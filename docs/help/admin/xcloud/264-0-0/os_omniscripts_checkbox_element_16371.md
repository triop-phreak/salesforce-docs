---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606c87d1450e997945492c3ecb04d0a1d050f37ba5e3ecf04168712af6c06880
title: Omniscripts Checkbox Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_checkbox_element_16371.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_checkbox_element_16371.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7d6942e62a2f3bd6d529e686fa573aa69a45ae7a9d05ddc4f9cfefce99d33b
description: Enable users to select a checkbox by adding the Checkbox element to your Omniscript. For example, map the user's yes or no answer to a true or false field in a record. Checkbox is a boolean input control and returns true or false to the Data JSON.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Checkbox Element

Enable users to select a checkbox by adding the Checkbox element to your Omniscript. For example, map the user's yes or no answer to a true or false field in a record. Checkbox is a boolean input control and returns true or false to the Data JSON.

To enable the checkbox by default, select **Default Value**.

When you use a checkbox in an edit block, the value of the Checkbox Label field for the checkbox is sometimes not updated in the designer or the preview. It's also not updated in the Elements Inside Edit Block section. If you face this issue, select the checkbox, and click **Edit Properties as JSON**. Update the value of the checkLabel parameter in the JSON.