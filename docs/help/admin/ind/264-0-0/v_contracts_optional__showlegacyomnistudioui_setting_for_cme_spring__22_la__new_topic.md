---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26b0bab28778e0d56c1194c967578b23232a8f120a0b745a527640441bc92172
title: "Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_optional__showlegacyomnistudioui_setting_for_cme_spring__22_la__new_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eba9d33f06950bfb50ac781cc71b1de4706a644513c114c4151e909962773451
description: If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: ShowLegacyOmniStudioUi Setting for CME Spring '22

If the Omnistudio Perm is enabled in your org, then you need to configure the ShowLegacyOmniStudioUi setting to install Vlocity CLM Contract Cards successfully.

1. From Setup, in the Quick Find box, enter **Omni Interaction Configuration**.
2. Click **Omni Interaction Configuration**.
    
    The Omni Interaction Configuration window opens.
3. Click **New Omni Interaction Configuration** to add a variable.
4. Add the following details:
    
    - Label ShowLegacyOmniStudioUi
    - Name ShowLegacyOmniStudioUi
    - Value true
5. Click **Save**.