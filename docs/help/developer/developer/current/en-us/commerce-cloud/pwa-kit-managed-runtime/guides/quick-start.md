---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 191ea6a663618c7b480afece3a3bd91db15880d5b82dba05e71f2cbbae1649a6
title: Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/quick-start.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/quick-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8257cc762aa5fe3c99bac5107ffb2da9e469a627bfc3561990ff4f1b02a223dc
products:
  - B2C Commerce
---
# Quick Start

This guide features streamlined instructions for experienced [Node.js](https://nodejs.org/) developers who want to get started with PWA Kit immediately using a demo storefront and a demo sandbox for the back end.

## Prerequisites

- Node.js 22+ and npm 10+.
- Apple silicon users: If you haven’t installed Rosetta already, run `softwareupdate --install-rosetta`.

For detailed setup instructions, see [Set Up Your Local Environment](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/setting-up-your-local-environment.md).

## Generate the Project

To create a project using the [Retail React App](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/retail-react-app.md) template and connect the project to the demo sandbox, open a terminal and run the following command:

```bash
npx '@salesforce/pwa-kit-create-app@latest' --preset retail-react-app-demo
```

This creates a directory called `retail-react-app-demo`. Open this folder in your text editor and start exploring!

## Start Your Web Server

To start your local web server run the following commands:

```bash
cd retail-react-app-demo
npm start
```

Now that the development server is running, you can open a browser and preview your storefront:

- Go to [http://localhost:3000/](http://localhost:3000/)

Changes made to your project files will be visible in your browser when you refresh.

After you’ve completed the tasks in this guide, [Deploy Your Code](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.md).
