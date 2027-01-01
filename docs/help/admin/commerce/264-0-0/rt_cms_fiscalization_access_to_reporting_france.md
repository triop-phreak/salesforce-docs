---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de6d66da39a09dbd1518f695fb33600a2222dcd15b19e329f1b4ffe36788c12a
title: Access to Reporting - France
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_access_to_reporting_france.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_access_to_reporting_france.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1e1bb34afdcddc98f996611db4acd44702033fc189297fbf2e1018f353030d
description: Retrieve required fiscal reports, like FR Journal Archive and FR Fiscal, from the EFSTA portal in Point of Sale CMS for audits in France.
products:
  - Commerce
release: "264"
---
# Access to Reporting - France

Retrieve required fiscal reports, like FR Journal Archive and FR Fiscal, from the EFSTA portal in Point of Sale CMS for audits in France.

In the event of an audit in France, auditors may request specific reports to be made available:

- FR Journal Archive
- FR Fiscal
- FR Grand Totals

These reports can be accessed via the EFSTA portal, and each register in the store should have its reports downloaded. Here are the steps for downloading and verifying the reports:

## Downloading Reports

To download reports:

1. Log in to EFSTA using Google Auth.
2. After logging in, you'll see the dashboard screen.
3. Select EFR from the left-hand menu.
4. Select your store and register, then select the three dots at the end.
5. Select a date range and select "Share Data."
6. Note the provided password and copy it. You'll need it for the next step.
7. Select the provided LINK.
8. Download the following three files from the dropdown option on the EFSTA portal:
    
    - FR Journal Archive (.jou file)
    - Proof.js utility (can verify FR Fiscal)
    - Proof.js utility (can verify FR Grand Totals)

## Verifying Reports

To verify reports:

1. Download the proof.js file provided on the portal.
2. Place all these downloaded files in one folder named "EFR" under the Downloads section of your Mac.
3. Install Node.js on your local machine (download from [https://nodejs.org/en/download/](https://nodejs.org/en/download/)).
4. Open a terminal window and go to the correct folder by typing "cd ~/Downloads/EFR."
5. To verify the files' presence, type "ls -l," and you should see the files listed.

## Running Verification Commands

To run verification commands:

1. Execute the following two commands in the terminal:
    
    - node proof.js \*total.xml
    - node proof.js \*export.xml If you're using a MacBook, you can right-click on the folder containing EFR files and proof.js, then select "New Terminal at Folder." This will take you directly to the correct folder in the terminal.
2. In the terminal window, type the following commands:
    
    - node proof.js \*total.xml
    - node proof.js \*export.xml

You should see "Summary OK" for each command, indicating that the files meet the fiscal requirements.

## Running Verification Commands

On the EFSTA service portal under the EFR tab, to identify a store's registers, look for your store ID as shown:![Identify your register for French fiscalization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_identify_register_france.png)