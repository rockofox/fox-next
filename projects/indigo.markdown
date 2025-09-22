---
title: Indigo
date: '2023-12-10T00:00:20+01:00'
author: ''
authorTwitter: ''
cover: ''
tags:
  - ''
  - ''
keywords:
  - ''
  - ''
description: Multiparadigm programming language designed to be satisfyingly functional  
summary: Multiparadigm programming language designed to be satisfyingly functional 
showFullContent: false
readingTime: false
hideComments: false
color: ''
github: https://github.com/rockofox/indigo
link: https://indigo.fox.boo/
status: active
weight: 1
---

<img align="right" width="140" height="130" src="https://github.com/rockofox/indigo/blob/main/assets/logo.png?raw=true" alt="indigo logo">

Indigo is an **experimental** multiparadigm programming language designed to lay focus on functional programming, clearity and convinience.
Inspired by F# and Haskell, it aims to deliver satisfactory functional programming features, while exploring new concepts.
```julia
let greet (name: String) => IO = println "Hello " : name
let main => IO = do
    let person = Person { name: "Lily", age: 22 }
    greet person.name
end
```
```julia
map (`*`2) [2, 4, 6, 8]     # [4, 8, 12, 16]
```
### Features
* Structures
* Traits
* Polymorphism
* Partial Functions
* Lambda/Anonymous functions
* Pattern Matching
* Types
* Function Composition/Pipelines
* Imports

### Roadmap
* Documentation
* Generics
* Contracts/Constraints
* Uniform Function Call Syntax
* Named and optional parameters
