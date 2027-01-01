---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c0c94ba00b3295d3c1a56644b25c53f497705bc631eafab5f3cf933053f8352
title: Import a Client Certificate for Your Endpoint URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/wf_outbound_messages_client_cert.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.wf_outbound_messages_client_cert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c74e74453ff6223542f574364013507c4fd830142ba6744578f53cc15c98b19
description: If the endpoint URL of your outbound message uses a client certificate, import it to put your outbound message into action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Import a Client Certificate for Your Endpoint URL

If the endpoint URL of your outbound message uses a client certificate, import it to put your outbound message into action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="wf_outbound_messages_client_cert__d5580e124"><a name="wf_outbound_messages_client_cert__d5580e124"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

1. From Setup, enter API in the Quick Find box, then select **API**
2. Click **Generate Client Certificate**.
3. Save the certificate to the appropriate location.
4. Import the downloaded certificate into your application server and configure your application server to request the client certificate.