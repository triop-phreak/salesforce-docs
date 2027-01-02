---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdeab0cc083e9b88dfa8454222080d3e6878d3ea0fa4c8e3eb6f1dd6c7fecd52
title: Reimport Stripe Data into the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-reimport-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-reimport-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a4ec22a872383a0caf8293c78a573eefe86c519b56924855d349656b09f578e
products:
  - AppExchange
---

# Reimport Stripe Data into the Checkout Management App

The Checkout Management App (CMA) automatically pulls new Stripe data into your org, so usually you don’t need to import anything manually. However, if data in the CMA is missing or incorrect, you can manually reimport Stripe data.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

| User Permissions Needed                   |                |
| ----------------------------------------- | -------------- |
| To configure the Checkout Management App: | CMA Admin User |

**warning:** The reimport process overwrites existing Stripe data in your org. Changes you’ve made to existing data are lost. Report and dashboard customizations and notification settings aren’t affected.

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Checkout Setup**.

4.  In the Import Existing Data section, select **Re-import Data**.

5.  Confirm that you want to overwrite the existing Stripe data, and then click **Yes, Reimport Data**.
