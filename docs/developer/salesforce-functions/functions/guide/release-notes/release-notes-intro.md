---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1286bd734296d68ed490cbbe283e62ee05328f8361660f753c0c9625a0e05260
title: Salesforce Functions Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/release-notes/release-notes-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/release-notes-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d192ddda80ddeff7f9e103754bb557de8861d6f64ab3f530b5f6f92d7e5f808
products:
  - Salesforce Platform
---
# Salesforce Functions Release Notes

See what’s new in Salesforce Functions so you can run complex business logic in a secure, multi-tenant aware, and auto-scaling environment.

## October 10, 2023

Salesforce Functions is retiring on January 31, 2025. To keep the functionality of the functions deployed to your org, migrate them to a different product before the end-of-life date.

See [Salesforce Functions Retirement](https://devcenter.heroku.com/articles/salesforce-functions-retirement/) for the retirement timeline and more information on migrating your functions.


## February 11, 2023

Salesforce Functions now supports custom buildpacks. You can add custom buildpacks to your functions to change their build behavior. Adding buildpacks allows you to use other languages, libraries, and frameworks. 

See [Use Custom Buildpacks with Functions](https://developer.salesforce.com/docs/platform/functions/guide/custom-buildpacks.html) for more info.


## January 30, 2023

We made internal improvements to ensure compute environments are continuously updated to the most-recently updated version of their [stacks](https://devcenter.heroku.com/articles/stack). This change applies to both new and existing functions. No action is required on your part. For more information, please refer to [buildpack rebase](https://buildpacks.io/docs/concepts/operations/rebase/).


## January 4, 2023

#### New Regions for Salesforce Functions

As of Jan 4, 2023, Salesforce Functions is available in 6 regions around the world. Previously, Salesforce Functions compute environments were only located in Virginia, USA.

The regions now supported by Salesforce Functions are:

- Virginia, USA
- Oregon, USA
- Dublin, Ireland
- Frankfurt, Germany
- Tokyo, Japan
- Sydney, Australia

See our [blog post announcement](https://developer.salesforce.com/blogs/2023/01/salesforce-functions-is-globally-available) for more info.

#### Python for Salesforce Functions in Open Beta

[Python support for Salesforce Functions](https://github.com/heroku/sf-functions-python/) is now in open beta.

See our [Trailblazer community announcement](https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000JflR0SAJ) for more info.


## September 28, 2022

Newly deployed Salesforce Functions are now based upon the Heroku-22 stack rather than the Heroku-20 stack. Existing functions are unaffected until the next time they're manually deployed. In the Heroku Dev Center, visit the [Heroku Changelog](https://devcenter.heroku.com/changelog) to see the most recent stack updates and [Heroku Stacks](https://devcenter.heroku.com/articles/stack) to learn more about how stacks work.

More specifically, Salesforce Functions compute environments build on the most-recently upgraded stack, and each Heroku Stack can include updated versions of packages and utilities. These changes can affect the behavior of your functions, but won’t impact existing deployed functions. If you encounter errors you believe are related to the Heroku Stack, contact Salesforce Support or your account executive.


## March 1, 2022

Build and run Salesforce Functions without building containers or images.

You can test, invoke and debug your functions locally in seconds with the Salesforce CLI. 

## October 12, 2021

Salesforce Functions is Generally Available. Welcome to Salesforce Functions!

A Salesforce Functions license is required to enable functions for your DevHub org. Contact your Salesforce account representative for steps to acquire the license.

