---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1fd3d733a0accf924075fcab0e09a894a5a5f38ebb02376ecd2a111f3faa878
title: Add a Display Field to a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_field_to_a_flexcard_30250.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_field_to_a_flexcard_30250.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b127ff71459d006ff0c62c905a52b2fb156b75db121121c1f24eefdae382381f
description: Display data fields returned from a data source on a Flexcard. For example, display Policy information for an Account.
products:
  - Omnistudio
release: "264"
---
# Add a Display Field to a Flexcard

Display data fields returned from a data source on a Flexcard. For example, display Policy information for an Account.

1. From the App Launcher, find and select **Flexcards**.
2. Expand a Flexcard and select a version.
3. If needed, deactivate the Flexcard for editing the Flexcard.
4. Drag the **Field** element from the element panel to the canvas.
5. Enter information as needed:
    
    - The Placeholder, Label, and Output fields support concatenated strings, including a combination of plain text and supported merge fields with custom labels, such as `{Label.AccountName} > {Name}` or `{Name} + {Id}`.
    - For date fields, ensure that the date value matches the user locale format. For example, your date value comes from the custom data source `[{"DOB" : "28-03-2015"}`, and your locale is en\_US, which has a format of M/D/YYYY. Because months only go up to 12, the number 28 doesn’t work which results in an incorrect date. Instead, unless you localize your application, update the format to match the date to `DD/MM/YYYY`, or select a text field type.
    - If you don't select the user locale for formatting, the Flexcard author’s user locale determines the format for the date, time, and currency.