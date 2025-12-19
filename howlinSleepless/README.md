# Sleepify Shopify Starter Theme v1.0.1

*Please create a [BitBucket issue](https://bitbucket.org/sleeplessmedia/sleepify-rebuild-2022/issues) for any compatibility problem you experience.
  
## Tested on:
* Node v12.15.0
* NPM v6.13.4
* macOS Catalina v10.15.3
* Windows 10
* Themekit v1.0.3

## What is Sleepify?
A Shopify starter theme by Sleepless Media. It includes styling / integration for the following apps:

* Boost PFS
* Recharge / Ongoing

Sleepify is fully functional out of the box, meaning you can complete a buyflow on install. 

## What does Sleepify do?
* Bundles and compiles all SASS files in /src/_dev/sass/ and outputs your bundled CSS file to /src/assets/_sleepify.min.sass.css
* Bundles all Javascript files from /src/_dev/js/ and transpiles any ES6 syntax to ES5, then outputs a bundle file to /src/assets/_sleepify.min.js
* When changes detected, compresses all files in the /src/_dev/ directory and outputs as /src/assets/_sleepify.zip that can work as a backup or roll-back point.
* If run in **reload mode**, the browser reloads when changes when any files are detected.

## How do I use Sleepify?
1. [Visit BitBucket Downloads by Tags and download newest version.](https://bitbucket.org/sleeplessmedia/sleepify-rebuild-2022/downloads/)
2. Extract zip to project folder.
3. `cd <directory>`  
4. `yarn install`  
5. `yarn dev`
6. `yarn build` for production.

## How do I see what Sleepify has to offer?
We maintain this repo as a theme on a [demo Shopify Store](https://sleepify-master.myshopify.com/) ( Password: sleepify ). 
Visit the "Resources" page to see all pre-built components available for use, as well as major page templates.

## Can I use Sleepify with an existing Shopify theme?
Sleepify is intended to be minimal, but it still has opinionated CSS which make wreak havoc on an existing site. Use Sleepify with an existing theme _**at your own risk**_, and refer to a more experienced developer if you aren't sure of the consequences of using any part of Sleepify.

## Included Libraries
* [Cart.js](https://cartjs.org/) - A Javascript library to power your Shopify theme's cart.
* [jQuery](https://jquery.com/) - jQuery is a fast, small, and feature-rich JavaScript library. It makes things like HTML document traversal and manipulation, event handling, animation, and Ajax much simpler with an easy-to-use API that works across a multitude of browsers.
* [Slick](https://kenwheeler.github.io/slick/) - "The last carousel you'll ever need"
* [Hamburgers](https://jonsuh.com/hamburgers/) - Library for animated hamburger icons

## Build Process Features 
* Gulp 4 Bundling
* Sass compilation via node-sass for Gulp
* "Briefcase" project compression / backup into your /assets/ dir.
* BrowserSync for automatic browser reload. Note: Requires tweaking gulpfile.js to work.

## Contribute
Sleepify hopes to be a collaborative effort. If you'd like to contribute, please consider creating a pull request or forking the project.