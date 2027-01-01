---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ee1924a992883e350be642b7c95ece4e3ac4d13fd698e954986dbeccdd5cc2
title: Using a Matrix Lookup with Insurance Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_using_a_matrix_lookup_with_insurance_rules_608252.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_using_a_matrix_lookup_with_insurance_rules_608252.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cbe5906cb9bbeeaadcf41911c9e472eedcc0287e4a57d56decee09abf63cb10
description: You can use a matrix lookup when you create underwriting eligibility rules.
products:
  - Insurance
release: "264"
---
# Using a Matrix Lookup with Insurance Rules

You can use a matrix lookup when you create underwriting eligibility rules.

For example, your Watercraft Insurance product might not insure boats with specific hull types. You could create a calculation matrix with the different hull types and use a matrix lookup with your underwriting rule to determine if the hull type is allowed.

For an example of a completed eligibility rule using a Matrix Lookup, see the image below:

![Illustrates a completed eligibility rule with a matrix lookup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/permittedhulltypes.png)

The **Applicable Type** would be Quote, the **Transition Name** would be from Submit > Decline, and the **Action** would be Decline Quote. The expression to look up a matrix would use the following syntax: `LookupMatrix('Matrix Name', INPUT('Matrix Input Variable Name', Input Data), 'Matrix Output Variable Name') = 'Returned Value'`

The expression for the underwriting rule when used would appear as follows:

```
LookupMatrix('HullTypeUnderwriting', INPUT('Watercraft Hull Type', WC.wcHullType), 'hullApproval') = 'Decline' 
```

If you have an Insurance Product that is only available in a specific state, you could use an eligibility rule to determine whether the applicant is in the relevant state before displaying the product. You can use matrix lookup function to look for the state based on the zip code. The eligibility rule in this instance would appear as follows:

```
EXIST(LookupMatrix('ZipcodeStateLookup',INPUT('zipcode', zipcode),'state'), 'CA') 
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Underwriting (workflow) and eligibility rules don't support the use of decision matrices in Business Rules Engine.