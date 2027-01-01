---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e678c2920362165252d44ae3332da45d664627329fd2bc96de27aa394448297
title: Set Up Telemetry Definition and Action Management in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_telemetry_definition_and_action_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_telemetry_definition_and_action_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69162ea9ab8897f49caa294df694d8cd5107652d836c3b4d6aac7d5f2c987f66
description: Telemetry Definition and Action Management lets admins define the sensors and actuators of connected assets, and the remote actions that can be sent to them. Customer support reps then launch those actions from an asset record.
products:
  - Manufacturing
release: "264"
---
# Set Up Telemetry Definition and Action Management in Manufacturing Cloud

Telemetry Definition and Action Management lets admins define the sensors and actuators of connected assets, and the remote actions that can be sent to them. Customer support reps then launch those actions from an asset record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27860e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27860e72 ">To set up telemetry definitions and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27860e72 ">Context Service Admin, Context Service Runtime, Industry Service Excellence, Omnistudio Admin, Product Catalog Management Designer, Telemetry Definition and Action Management Designer, Unified Catalog Admin, and Asset Connected Services permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27860e72 ">To launch remote actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27860e72 ">Context Service Runtime, Industry Service Excellence, and Asset Connected Services permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A customer calls because a remote compressor isn’t responding. The support rep launches a remote restart action from the asset record, which sends the command to the unit through the telematics provider.

1. Turn on Connected Asset Services, Telemetry Definition and Action Management, the prebuilt components, and Context Definitions, and assign the permission sets.
    
    See [Permissions and Features](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_perms.htm&type=5&language=en_US).
2. Create telemetry definitions, upload their component structures, and activate a version.
    
    See [Create a Telemetry Definition](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_create_version.htm&type=5&language=en_US).
    
    See [Upload Telemetry Definition Component Structure](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_upload_cs.htm&type=5&language=en_US).
    
    See [Activate a Telemetry Definition Version](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_activate_version.htm&type=5&language=en_US).
3. Create telemetry action definitions, with steps and step attributes.
    
    See [Create a Telemetry Action Definition](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_create_version.htm&type=5&language=en_US).
    
    See [Create Telemetry Action Definition Steps and Add Step Attributes](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_steps_and_attributes.htm&type=5&language=en_US).
4. Generate service processes for the telemetry action definitions, set them up in Unified Catalog, and add the Action Launcher component to the Asset record page.
    
    See [Service Process Generation for Telemetry Action Definitions](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_generate_svc_proc.htm&type=5&language=en_US).

#### See Also

- [Set Up Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&type=5&language=en_US)
- [Telemetry Definition and Action Management](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_parent.htm&type=5&language=en_US)
- [Telemetry Definition and Action Management Workflow](https://help.salesforce.com/s/articleView?id=xcloud.ca_telemetry_defn_actn_mgmt_workflow.htm&type=5&language=en_US)