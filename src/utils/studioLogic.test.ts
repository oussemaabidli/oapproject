import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  hasValidationErrors,
  normalizePathname,
  parseRoute,
  validateContactForm,
} from './studioLogic';
import { PROJECTS } from '../data/projects';

test('normalizePathname strips trailing slashes and query strings', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/projects/'), '/projects');
  assert.equal(normalizePathname('/projects/talel?ref=home#top'), '/projects/talel');
  assert.equal(normalizePathname(''), '/');
});

test('parseRoute resolves all studio routes cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/projects'), { page: 'projects' });
  assert.deepEqual(parseRoute('/projects/talel'), { page: 'project-detail', slug: 'talel' });
  assert.deepEqual(parseRoute('/services'), { page: 'services' });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
  assert.deepEqual(parseRoute('/process'), { page: 'process' });
  assert.deepEqual(parseRoute('/contact'), { page: 'contact' });
  assert.deepEqual(parseRoute('/unknown/path'), { page: 'not-found', path: '/unknown/path' });
  assert.deepEqual(parseRoute('/projects/a/b'), { page: 'not-found', path: '/projects/a/b' });
});

test('filterProjects filters portfolio accurately across categories', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 5);

  const ai = filterProjects(PROJECTS, 'AI & Innovation');
  assert.deepEqual(
    ai.map((p) => p.slug),
    ['unimind'],
  );

  const business = filterProjects(PROJECTS, 'Business Software');
  assert.deepEqual(
    business.map((p) => p.slug),
    ['aop-restaurant-pos'],
  );

  const saas = filterProjects(PROJECTS, 'SaaS & Platforms');
  assert.deepEqual(
    saas.map((p) => p.slug),
    ['talel', 'unimind'],
  );

  const concepts = filterProjects(PROJECTS, 'Product Concepts');
  assert.deepEqual(
    concepts.map((p) => p.slug),
    ['unimind', 'digital-portfolio-device'],
  );
});

test('validateContactForm rejects empty or invalid inputs', () => {
  const emptyErrors = validateContactForm({
    name: '',
    company: '',
    email: '',
    projectType: '',
    budget: '',
    description: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.projectType);
  assert.ok(emptyErrors.description);

  const badEmailErrors = validateContactForm({
    name: 'Alex',
    company: 'Northwind',
    email: 'invalid-email',
    projectType: 'Web Application',
    budget: 'To be discussed',
    description: 'We need a custom web platform for our operations team.',
  });
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.name, undefined);
});

test('validateContactForm accepts complete valid submissions', () => {
  const errors = validateContactForm({
    name: 'Jordan Lee',
    company: 'Studio Group',
    email: 'jordan@example.com',
    projectType: 'SaaS Platform',
    budget: '$15,000 – $35,000',
    description:
      'Looking to design and build a multi-role B2B web platform with PostgreSQL backend.',
  });
  assert.equal(hasValidationErrors(errors), false);
});
