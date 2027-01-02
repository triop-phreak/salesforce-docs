---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8fbe005e20e32fc4315c19fdd6d8c3ab7110900ca08956ae4978d6836faae56
title: Salesforce Classic vs. Lightning Experience Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-lightning.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-lightning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c18829c319955a6d2cc201c917ff4082fcf208b76c11bdbc74ccd1980d7befe
products:
  - Salesforce Platform
---

# Salesforce Classic vs. Lightning Experience Issues

These issues are caused by switching between Salesforce Classic and Lightning Experience.

|Issue|Solution|
|-----|--------|
|A UI check incorrectly returns `Theme4t` instead of `Theme3` when the user is using the Classic UI on mobile devices. This issue occurs with Visualforce global `$User.UIThemeDisplayed` and Apex class `UserInfo.getUiThemeDisplayed` commands.|Check the user’s current UI by verifying if the `sforce.one` JavaScript object is available; this object is not available in the Classic UI.|

