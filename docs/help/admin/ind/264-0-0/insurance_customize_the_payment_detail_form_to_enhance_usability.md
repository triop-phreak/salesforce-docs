---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1619a9314d397e3d2061f8ccdf91c94897eb1536dcfd39f4b20ccacb9be0c94a
title: Customize the Payment Detail Form to Enhance Usability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_the_payment_detail_form_to_enhance_usability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_payment_detail_form_to_enhance_usability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e224db00bd87a9870e8ecb8abf132970e7e310e9fc738c8750571fb3f1b04e16
description: Claims adjusters can process losses more efficiently by using forms that show only the elements that they need in an intuitive layout.
products:
  - Insurance
release: "264"
---
# Customize the Payment Detail Form to Enhance Usability

Claims adjusters can process losses more efficiently by using forms that show only the elements that they need in an intuitive layout.

The **New Item Loss** form walks users through a logical flow of information, showing:

- **Description** and **Payee** first along with **Benefit Type**, if it’s part of the coverage spec
- Custom fields
- **Claim Amount** or a **Calculate** button, as appropriate, and **Adjusted Amount**

For example, a rental car coverage uses a custom field set with **Limit Unit Count** (a number) and **Limit Unit of Measure** (days), but not **Claim Amount**. On the corresponding payment detail form, the user enters 4 Days of car rental. To calculate the default benefit amount for the **Adjusted Amount** field, they click **Calculate**.

**Where:** Available in Spring '22 and later releases.

**Why:** Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.

**How:** Configure a custom field set on the Claim Coverage Payment Detail object. To associate the custom field set with a Coverage Spec, use the **Insurance Configuration Setup** custom setting. After you complete the configuration tasks, the payment detail form shows the custom fields that are associated with the selected coverage. If needed, the form also shows a **Calculate** button.

## See Also

[Customize the Claim Loss Payment Detail Form](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_payment_detail_form_618950.htm&release=264.0.0&type=5 "Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.")