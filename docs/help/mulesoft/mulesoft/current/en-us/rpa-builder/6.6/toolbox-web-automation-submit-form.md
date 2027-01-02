---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 33f5a185de504646b09c5603a1bcef3a57e3c7e4e8df3fdccfcdfb5d357a99fb
title: Submit Form
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-web-automation-submit-form.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-web-automation-submit-form
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3dbfb9a14a1a24f874a9882f62d2249376dd1eb6d2d7ab681b18f5cdd0be573
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Submit Form

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Web Automation_ object allows you to submit a form on a webpage. It will work on any field
contained within a form and submit the whole form.

## Properties

**Webelement Find Options**

- **Screenshot The recorded screenshot is displayed here.**

- **Use Regex to find Window (Enable Regex) Use this function if you want to use Regex when
  searching the window.**

Other Properties that are the same in all Action Steps in the _Web Automation_ are described in the
section on **Common Properties**. For reasons of clarity they are not shown here.

## Inbound Variables

**Element XPath**

**Window Title**

## Outbound Variables

The Action Step _Submit Form_ possesses no outbound variables.

## Wizard

Forms are often used on websites to collect various data. The most common example would be a
registration form to get an account to log in to a website. _Submit Form_ is a very simple-to-use
tool that allows you to transfer the required data. Just define an element XPath to identify the
form that you want to submit.

You do not have to use the submit button to start transferring the data; modifying any of the fields
contained in the form is sufficient.
