---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e99018fe39bb89f2a2246ee03eeae9fd876ba885564bac102c37bac7574b0d4b
title: Configure the Journey Entry to Use the Activated Data Extension Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_omni_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_omni_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a46023cb2496266bcc325ddcc96af52e23baf5160be73f173fc4a3dfc4065ccf
description: Next, Cumulus configures its journey entry source.
products:
  - Data 360
release: "264"
---
# Configure the Journey Entry to Use the Activated Data Extension Audience

Next, Cumulus configures its journey entry source.

1. In Marketing Cloud Engagement, navigate to Journey Builder.
2. Click **Create New Journey**.
3. Select **Multi-Step Journey**, and then click **Create**.
4. Name the journey 30-Day Credit Limit Alert.
5. For the Entry Source, drag a Data Extension type onto the canvas.
6. Click the Data Extension icon.
7. Select the folders **Shared Items > Shared Data Extensions > CDP Segments**.
8. Select the **Omnichannel Credit Limit Alert** data extension to use as the Entry Source.
9. Add a filter if applicable, and then click **Done**.
10. Under the configured Data Extension Entry Source, click the **Schedule** icon.
11. Click the **Recurring** journey type.
12. Set the schedule as often as needed.
13. Click **Summary**.
14. Click **Contact Evaluation**.
15. Select **Evaluate new records only**.
16. Select **All records in the file**.
17. Click **Summary**.
18. Click **Done**.