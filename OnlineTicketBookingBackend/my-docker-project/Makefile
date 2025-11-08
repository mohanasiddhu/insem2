# Makefile for building and managing the Docker project

.PHONY: build run test clean

build:
	docker build -t my-docker-project -f Dockerfile .

run:
	docker-compose up

test:
	docker-compose run --rm app pytest src/tests

clean:
	docker-compose down
	docker rmi my-docker-project