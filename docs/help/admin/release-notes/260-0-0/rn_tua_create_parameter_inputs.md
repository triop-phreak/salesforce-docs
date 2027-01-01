---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 582ae8711e3bce3989f86518fe64698579981396fa374c9a73225f01f058ce15
title: Model Custom Variables with Parameter Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_create_parameter_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_create_parameter_inputs.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1be99460aab52aba40e415aa2ff802ca9771c54942b93b562576b5197dbb2065
description: Drive scenario modeling by testing custom variables through manual parameter inputs. Parameter widgets now support text, number, and date entries, enabling you to see how dependent dashboard calculations respond to specific hypothetical values. Previously, users were limited to selecting from existing data, but now you can apply manual entries to model your financial or operational outcomes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Model Custom Variables with Parameter Inputs

Drive scenario modeling by testing custom variables through manual parameter inputs. Parameter widgets now support text, number, and date entries, enabling you to see how dependent dashboard calculations respond to specific hypothetical values. Previously, users were limited to selecting from existing data, but now you can apply manual entries to model your financial or operational outcomes.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To build interactive scenario models, create a parameter in your semantic data model and select its data type. If you want your data to calculate updates, create a calculated field for the parameter. Next, add a Parameter widget to your dashboard and select the parameter you created. Finally, use the preview mode to test your work by typing in different values to see how the dashboard updates.