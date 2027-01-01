---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 135e41fd7f9094296d1b3df0dafa2438d6f7426a1646c49d908eb5a16867c490
title: Creating the InsuranceProduct Trigger Insurance Configuration Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_creating_the_insuranceproduct_trigger_insurance_configuration_customsetting_598077.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_insuranceproduct_trigger_insurance_configuration_customsetting_598077.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd06731de9d3a5404fee6307d4125e53f204d07e667aff809b9f0c305cc57b0d
description: In addition to the InsuranceProductTrigger, you also need to enable an Insurance Configuration Setup Custom Setting to turn on the trigger.
products:
  - Insurance
release: "264"
---
# Creating the InsuranceProduct Trigger Insurance Configuration Custom Setting

In addition to the InsuranceProductTrigger, you also need to enable an Insurance Configuration Setup Custom Setting to turn on the trigger.

1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Click **Manage** next to **Insurance Configuration Setup**.
4. Click **New**.
5. Enter EnableProductConfigChangeLog in the **Name** field.
6. Enter Yes or yes in the **Setup Value** field.
7. Click **Save**.

The InsuranceProductTrigger is on after you create this Insurance Configuration Custom Setting.