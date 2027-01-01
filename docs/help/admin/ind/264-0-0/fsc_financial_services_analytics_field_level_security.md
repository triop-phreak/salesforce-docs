---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1a5484a5784367fe41974ec1059ff104f44fc08d10785bce3a112e360f5496
title: Set Field-Level Security to Enable Creation of CRM Analytics for Financial Services Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e038d42f3f69cd8218aafcd548e27a9bea46dbe0925a23abcee08c4cfd4b25d
description: Before creating Analytics for Wealth Management, Analytics for Insurance, Consumer Banking Starter Analytics, or Wealth Starter Analytics, make sure the Analytics Integration User has access to all fields used in the app.
products:
  - Financial Services
release: "264"
---
# Set Field-Level Security to Enable Creation of CRM Analytics for Financial Services Apps

Before creating Analytics for Wealth Management, Analytics for Insurance, Consumer Banking Starter Analytics, or Wealth Starter Analytics, make sure the Analytics Integration User has access to all fields used in the app.

If users don’t have proper field-level security permissions when they run a dataflow, the dataflow can fail. Here’s how to set Salesforce field-level security to enable the Analytics Integration User to see all fields used in the app.

Follow these steps in Lightning Experience.

1. In Setup, enter object in the Quick Find box, and click **Enter**.
2. Select **Object Manager**.
3. Enter the name of the object whose field-level security you need to edit in the Quick Find box, and click **Enter**.
4. Select the object you need to edit, then select **Fields & Relationships**.
5. Select the field you need to edit, then select **Set Field-Level Security**.
6. Look for the Analytics Cloud Integration User, check the boxes for the required fields under Visible, and click **Save**.
7. Repeat steps 5 and 6 for all fields you want to use.
8. Refresh your browser cache.

Follow these steps in Salesforce Classic.

1. In Setup, enter the name of the object whose field-level security you need to edit in the Quick Find box and click **Enter**.
2. Click the name of the object.
3. The next window shows all the fields for the object. Go to the one(s) where you need to edit field-level security.
4. Look for the Analytics Cloud Integration User, check the boxes for the required fields under Visible, and click **Save**.
5. Repeat steps 2 through 5 for all objects with fields you want to use.Refresh your browser cache.