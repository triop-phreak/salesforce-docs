---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 285e70be901612e754238cf092b2f44c26dce02f4db67f2424ff10395cc00a02
title: Deactivate a B2C Commerce Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_deactivate_a_b2c_commerce_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_deactivate_a_b2c_commerce_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba6269179e04d8ac2972bce3dbdaabb10cb6d2bf85253035a3993791491d515
description: Deactivate the B2C Commerce storefront integration or a related feature. Before refreshing or running DBInit on a B2C Commerce instance, deactivate all of its connections.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Deactivate a B2C Commerce Connection

Deactivate the B2C Commerce storefront integration or a related feature. Before refreshing or running DBInit on a B2C Commerce instance, deactivate all of its connections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter B2C Commerce Connections, and then select **B2C Commerce Connections**.
2. In the Tenant Connections section, find the row containing the connection that you want to deactivate, and click **Edit**.
3. In the Selected Connection Types box, select the types that you want to deactivate, then move them to the Available Connection Types box by clicking the left arrow.
    
    To delete web stores used with a deactivated connection, use Apex code or a tool like Postman. You can’t delete web stores in the Salesforce UI.
4. Click **Save**.

When a connection is deactivated, it no longer appears in the Tenant Connection List. However, depending on its connection type, it might not deactivate immediately. In that case, it appears in the Tenant Connections List with the status Pending Deactivation until it deactivates. When that happens, a notification is sent to the System Administrator email address.