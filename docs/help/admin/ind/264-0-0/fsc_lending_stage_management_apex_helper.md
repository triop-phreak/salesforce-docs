---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702537f75b22a3e4bf5026247b874e1598229fa60caa37704a0d3b74ee87f980
title: Create an Apex Class CDSCacheHelper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_apex_helper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_apex_helper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86ad5a2f75de86e3db1038d06fffb4db8456c1a3f1529b5ec92e1806aa95a19d
description: This Apex class creates a mapping from the participant role name to the participant role ID and from the participant group name to the participant group ID.
products:
  - Financial Services
release: "264"
---
# Create an Apex Class CDSCacheHelper

This Apex class creates a mapping from the participant role name to the participant role ID and from the participant group name to the participant group ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d339699e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339699e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
2. Click **New**.
3. Enter the Apex Class.
    
    ```
    public class CDSCacheHelper {
    
        public static Map<String, String> PARTICIPANT_ROLE_NAME_TO_ID = new Map<String, String>();
        public static Map<String, String> PARTICIPANT_GROUP_NAME_TO_ID = new Map<String, String>();
        
        public static void loadCDSData() {
        
            if (!(PARTICIPANT_ROLE_NAME_TO_ID.isEmpty() || PARTICIPANT_GROUP_NAME_TO_ID.isEmpty())) {
                return;
            }        
            
            // Caching participant roles
            List<Participantrole> paticipantRoles = [SELECT ID, DeveloperName FROM ParticipantRole WHERE IsActive = true];
            for (Participantrole role: paticipantRoles) {
                PARTICIPANT_ROLE_NAME_TO_ID.put(role.DeveloperName, role.ID);
            }
            
            // Caching participant groups
            List<Group> groups = [SELECT ID, DeveloperName FROM Group WHERE Type = 'Participant'];
            for (Group groupData: groups) {
                PARTICIPANT_GROUP_NAME_TO_ID.put(groupData.DeveloperName, groupData.ID);
            }
            
        }
        
    }
    ```
4. Save your changes.