---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f87d586ba087626f1cab9d99f34ffc51223c6e08500a95644df1381b2c8270
title: Set Up Org Preferences for Clean Energy Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_org_preferences_for_clean_energy_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_org_preferences_for_clean_energy_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6946d6aa4d08f10be80da9e82dd173b53ef4a4b32e165219ba8736d084e6a825
description: Set up the sharing settings and OmniStudio settings in your target org for Clean Energy Programs.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Org Preferences for Clean Energy Programs

Set up the sharing settings and OmniStudio settings in your target org for Clean Energy Programs.

1. Go to Setup.
2. To enable benefits, in the Quick Find box, search for and open Program and Benefit Management Settings, and then turn-on **Create and manage your programs, benefits, and goals**.
3. Set up Omni Interaction Configurations:
    1. In the Quick Find box, search for and open Omni Interaction Configuration.
    2. Click **New Omni Interaction Configuration**.
    3. In Label and Name, enter RollbackDRChanges.
    4. In Value, enter true, and then click **Save & New**.
    5. In Label and Name, enter RollbackIPChanges.
    6. In Value, enter true, and then save your changes.
4. To set sharing settings for Clean Energy Programs, in the Quick Find box, search for and open Sharing Settings, and then click **Edit** to set these values:
    
      
    | Object | Default Internal Access | Default External Access |
    | --- | --- | --- |
    | Program | Public Read Only | Public Read Only |
    | Program Product | Public Read Only | Public Read Only |
    | Benefit Type | Public Read Only | Public Read Only |
    | Omni UI Card | Public Read Only | Public Read Only |
    | Product | Public Read Only | Public Read Only |
    | Application Form Template | Public Read Only | Public Read Only |