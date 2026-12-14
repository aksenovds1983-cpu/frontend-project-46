install:
	npm ci

test:
	npm test

lint:
	npm run lint

lint-fix:
	npm run lint -- --fix

test-coverage:
	npm run test-coverage

run:
	gendiff __fixtures__/file1.json __fixtures__/file2.json

run-yaml:
	gendiff __fixtures__/file1.yml __fixtures__/file2.yml