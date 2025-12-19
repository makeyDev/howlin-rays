// Sleepify Starter Theme by Sleepless Media
// This is the main Gulp bundler config file that is responsible for compiling SASS to CSS and transpiling ES6 javascript to ES5.
// To avoid conflicts that might arise with bundling vendor files, this config does not handle vendor files and assumes
// you will import them in script tags within your script-tags.liquid snippet.
//
// Modes:
// Production - This mode is the same as Dev Mode, except that it does not watch for changes after running all tasks.
// Dev - This mode bundles and compiles SASS, bundles and transpiles JS, and watches for changes to SASS and JS.

const { src, dest, watch, series, parallel } = require("gulp");
const sass = require('gulp-sass')(require('sass'));
var sassGlob = require("gulp-sass-glob");
const sourcemaps = require('gulp-sourcemaps');
const concat = require("gulp-concat");
const uglify = require("gulp-uglify");
const postcss = require("gulp-postcss");
const autoprefixer = require("autoprefixer");
const cssnano = require("cssnano");
const babel = require("gulp-babel");
const log = require("fancy-log");
var atImport = require("postcss-import");
var notify = require("gulp-notify");
const plumber = require('gulp-plumber');
const t2 = require('through2');

const project = {
  vendor: {
    files_to_watch: ["./src/_dev/vendor/**/*"],
    styles: ["./src/_dev/vendor/**/*.css", "./vendor/**/*.scss"],
    scripts: ["./src/_dev/vendor/**/*.js"]
  },
  styles: {
    files_to_watch: ["./src/_dev/sass/**/*.{css,scss}", "./src/_dev/vendor/**/*.{css,scss}"],
    entry: ["./src/_dev/sass/main.scss"],
    dest: "./assets/"
  },
  scripts: {
    files_to_watch: ["./src/_dev/js/**/*.js", "./src/_dev/vendor/**/*.js"],
    files: ["./src/_dev/js/**/*.js"],
    dest: "./assets/"
  },
  templates: {
    files_to_watch: ["./src/**/*.liquid"]
  }
};

let reloadMode = false;

function concatVendorStyles() {
  return src(project.vendor.styles)
    .pipe(concat("_sleepify.vendor.bundle.css"))
    .pipe(dest(project.styles.dest))
}

function compileAuthoredStyles() {
  return src(project.styles.entry, {sourcemaps: true })
    .pipe(sassGlob())
    .pipe(
      sass({
        errLogToConsole: true
      })
    )
    .on("error", notify.onError())
    .pipe(postcss([autoprefixer(), atImport()]))
    .pipe(concat("_sleepify.authored.bundle.css"))
    .pipe(t2.obj((chunk, enc, cb) => { // Execute through2
      let date = new Date();
      chunk.stat.atime = date;
      chunk.stat.mtime = date;
      cb(null, chunk);
    }))
    .pipe(sourcemaps.write())
    .pipe(dest(project.styles.dest))
}

function concatVendorScripts() {
  return src(project.vendor.scripts, { alleyEmpty: true })
    .pipe(concat("_sleepify.vendor.bundle.min.js"))
    .pipe(babel({
      presets: [
        ['@babel/env', {
          modules: false
        }]
      ]
    }))
    .pipe(uglify())
    .pipe(t2.obj((chunk, enc, cb) => { // Execute through2
      let date = new Date();
      chunk.stat.atime = date;
      chunk.stat.mtime = date;
      cb(null, chunk);
    }))
    .pipe(dest(project.scripts.dest));
}

function compileAuthoredScripts() {
  return src(project.scripts.files, { allowEmpty: true })
  .pipe(plumber({errorHandler: notify.onError("Error: <%= error.message %>")}))
  .pipe(babel({
    presets: [
      ['@babel/env', {
        modules: false
      }]
    ]
  }))
    .pipe(concat("_sleepify.authored.bundle.js"))
    .pipe(t2.obj((chunk, enc, cb) => { // Execute through2
      let date = new Date();
      chunk.stat.atime = date;
      chunk.stat.mtime = date;
      cb(null, chunk);
    }))
    .pipe(sourcemaps.write())
    .pipe(dest(project.scripts.dest));
}

function watchFiles(cb) {
  log.info('Watching Files...');
  watch(project.styles.files_to_watch, series(compileAuthoredStyles, concatVendorStyles));
  watch(project.scripts.files_to_watch, series(compileAuthoredScripts, concatVendorScripts));
  cb(); 
}

const build = series(compileAuthoredStyles, concatVendorStyles, compileAuthoredScripts, concatVendorScripts);
const dev = series(compileAuthoredStyles, concatVendorStyles, compileAuthoredScripts, concatVendorScripts, watchFiles);

exports.default = build;
exports.build = build;
exports.dev = dev;
