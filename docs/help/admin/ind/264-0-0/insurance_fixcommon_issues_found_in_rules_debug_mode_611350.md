---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 980fb68e360240518733eaa84e3ce00caeba88667d8bbb8cfee7659345cbae8b
title: Fix Common Issues Found in Rules Debug Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_fixcommon_issues_found_in_rules_debug_mode_611350.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_fixcommon_issues_found_in_rules_debug_mode_611350.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb166ca1246713481eff1135b8dd4c95d9aab4ea76d73eae2fb7676251ec48c6
description: There are a few issues that often come up when you're running rules debug mode. Check for the usual suspects at the root of the problem and take steps to fix things.
products:
  - Insurance
release: "264"
---
# Fix Common Issues Found in Rules Debug Mode

There are a few issues that often come up when you're running rules debug mode. Check for the usual suspects at the root of the problem and take steps to fix things.

- Does the Attribute Value = Token Value?
    
    If it doesn't, try the following:
    
    - Refresh your browser.
    - Reprice the quote by clicking **Rate Now**.
    - If the mismatch of these values persists after you've done steps 1 and 2, contact Vlocity Support for assistance.
- Is your expression formed correctly?
    
    - Check the product code to make sure it points to an existing product.
    - Check for typos.
- Have you refreshed your browser lately?
    
    If not:
    
    - Clear your cache.
    - Refresh your browser.

If you find an issue with a rule, access the related attribute from a Product page to fix it.

1. Open the Products page in a new browser tab.
2. Navigate to the Product this attribute is attached to.
    
    This may be a root product spec, an insured item spec, a coverage spec, or an insured party spec.
3. Find the attribute and click the rules icon (the little blue scales) for the attribute, or the attribute value for an attribute value rule.
4. Make changes to the rule.
5. Click **Update** to save the rule to the attribute.
6. Back on the Quote UI, refresh your browser.
7. Verify that the rule's expression is now correct on the quote.