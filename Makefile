.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1281 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1281 demo

grafico:
	./bin/ara1281 grafico > assets/grafico.svg

serve:
	./bin/ara1281 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1281 grafico > /tmp/ara1281-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1281-grafico-check.svg
	./bin/ara1281 demo > /dev/null
	./bin/ara1281 diagnose exemplo/reunioes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
