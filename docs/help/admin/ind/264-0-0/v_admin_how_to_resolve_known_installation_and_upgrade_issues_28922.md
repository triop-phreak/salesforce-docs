---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d3cda5b17ba8b122c992deb36058eefa1040ac8a6721a64ea821f93ce89c0f6
title: How to Resolve Known Installation and Upgrade Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bfef7df3e366a5599f31d61f256dfc2b4f312229a7ee6eb53bdf7493ee3422f
description: Use these solutions to resolve known issues that may occur when installing or upgrading Salesforce Vlocity software.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# How to Resolve Known Installation and Upgrade Issues

Use these solutions to resolve known issues that may occur when installing or upgrading Salesforce Vlocity software.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352960e36">
            <p style="margin-bottom:0;">Error</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352960e42">
            <p style="margin-bottom:0;">Component</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352960e48">
            <p style="margin-bottom:0;">Solution</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Missing Organization Feature: ManyWho</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Lightning setup</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Allow users to relate multiple contacts to tasks and
              events:</p>
            <ol>
              <li>
                <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                  enter&nbsp;<span class="apiname">Activity</span>.</p>
              </li>

              <li>
                <p>Click&nbsp;Activity Settings.</p>
              </li>

              <li>
                <p>Click&nbsp;Allow Users to Relate Multiple Contacts to
                  Tasks and Events.</p>
              </li>

              <li>
                <p>Click&nbsp;Submit.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Missing Organization Feature:
              ContactsToMultipleAccounts</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Lightning setup</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Allow users to relate a contact to multiple accounts:</p>
            <ol>
              <li>
                <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                  enter&nbsp;<span class="apiname">Account Settings</span>.</p>
              </li>

              <li>
                <p>Click&nbsp;Account Settings.</p>
              </li>

              <li>
                <p>Click&nbsp;Edit.</p>
              </li>

              <li>
                <p>Click&nbsp;Allow users to relate a contact to multiple
                  accounts.</p>
              </li>

              <li>
                <p>Click&nbsp;Save.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Vlocity_cmt too many SOQL queries 201</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME Upgrade jobs: Populate Product Selling Period</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Increase the size of the product attributes processor batch job and the
              product hierarchy processor batch job:</p>
            <ol>
              <li>
                <p>From App Launcher, click Vlocity CMT
                  Administration.</p>
              </li>

              <li>
                <p>Click CPQ Configuration Setup.</p>
              </li>

              <li>
                <p>For <strong class="uicontrol">ProductAttributesBatchProcessorSize</strong>, change the
                  <strong class="uicontrol">SETUP VALUE</strong> to <kbd>500</kbd>.
                </p>
              </li>

              <li>
                <p>For <strong class="uicontrol">ProductHierarchyBatchProcessorSize</strong>, change the
                  <strong class="uicontrol">SETUP VALUE</strong> to <kbd>20</kbd>.
                </p>
              </li>

              <li>
                <p>Change <strong class="uicontrol">MTSEnabled</strong> to
                  <kbd>True</kbd>.
                </p>
              </li>

              <li>
                <p>Click Save.</p>
              </li>

              <li>
                <p>Refresh platform cache.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Error: No Object Class found for object: Product2</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">New org</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>The object class was not created. This may occur in a new org where EPC jobs
              had not yet been run.</p>
            <p>You can verify if Object Classes were created by
              going to the Dashboard and searching for objects. If no results are found or if
              the Product2 class is missing, then create the default object classes with
              layouts:</p>
            <ol>
              <li>
                <p>From App Launcher, click Vlocity CMT
                  Administration.</p>
              </li>

              <li>
                <p>Click EPC Jobs.</p>
              </li>

              <li>
                <p>Beside <strong class="uicontrol">CREATE OBJECT CLASSES</strong>, click Start.</p>
              </li>

              <li>
                <p>Beside <strong class="uicontrol">CREATE DEFAULT LAYOUTS</strong>, click Start.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">EXTERNAL_OBJECT_EXCEPTION</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation or upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Ensure your Org Cache has at least 10 MB. For more information,
              see Configuring CPQ Platform
              CacheConfiguring CPQ Platform Cache.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Job failure - Implementation Merge</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Vlocity Installation Assistant for CME Winter '20 and Spring '20</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Ignore the error message.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Error converting Map to SObject: Attempt to de-reference a null
              object</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Vlocity Installation Assistant</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Namespace creation is conflicting with sObjects. Contact Salesforce to
              revert the custom namespace or create a new environment.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Blank page when opening or running the Vlocity Installation
              Assistant.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Vlocity Installation Assistant</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Enable and deploy My Domain. For more information, see Preparing to Install the ​Salesforce Industries
              Communications, Media, and Energy Vlocity Applications Package.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Delete Default Object Layouts job hangs and never seems to
              complete</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME EPC jobs: Delete Default Object Layouts</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Install or upgrade to CME Winter '20 or later.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Customer was not able to open the OmniScript from the
              opportunity after upgrading INS Winter 2020</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">OmniScript</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>As a workaround, do not use an Omniscript Action in Cards. Instead, create a
              Vlocity Action with a URL, such as
              <code>ltng:/lightning/cmp/nsvlocityLWCOmniWrapper?ctarget=c%3OSlwcname&amp;amp;c__layout=lightning.</code>
            </p>
            <p style="margin-bottom:0;">This
              issue is fixed in INS Winter '20 Minor Release v107.1 and CME Winter
              ’20.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">No JS/CSS for OmniScripts Loaded in Visualforce Pages without
              Parameters</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">OmniScript</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Install or upgrade to INS Winter '20 or CME Winter
              ’20.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Missing attributes and/or fields - No object class found for
              object - vlocity_cmt_ObjectClass__c</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME EPC jobs</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Run the <strong class="uicontrol">Install Default Vlocity Objects and Layouts</strong> EPC
              job.</p>
            <ol>
              <li>
                <p>From App Launcher, click Vlocity CMT
                  Administration.</p>
              </li>

              <li>
                <p>Click EPC Jobs.</p>
              </li>

              <li>
                <p>Beside <strong class="uicontrol">Default Vlocity Objects and Layouts</strong>, click
                  Start.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Session cache showing unavailable in Diagnostic
              Check</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CPQ Configuration</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>In CPQ Configuration Setup there is a mismatch between the value defined for
              CPQPartition(Platform cache) and the value defined for CacheEnabled custom
              setting.</p>
            <p>To fix this issue:</p>
            <ol>
              <li>
                <p>From App Launcher, click Vlocity CMT
                  Administration.</p>
              </li>

              <li>
                <p>Click CPQ Configuration Setup.</p>
              </li>

              <li>
                <p>For <strong class="uicontrol">CacheEnabled</strong>, change the <strong class="uicontrol">SETUP
                    VALUE</strong> to <kbd>true</kbd>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Not able to see Vlocity components, such Omniscript,
              DataRaptor, Cards, Templates, etc., after completing the installation.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">User License</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Ensure you have a valid Vlocity user license:</p>
            <ol>
              <li>
                <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                  enter&nbsp;<span class="apiname">Installed Packages</span>.</p>
              </li>

              <li>
                <p>Click Installed Packages.</p>
              </li>

              <li>
                <p>Next to the package, click Manage
                  licenses.</p>
              </li>

              <li>
                <p>Ensure the User Profile has a license. If there is no license, contact
                  Salesforce Vlocity.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">No Configuration Found: Card Migration</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">DataPacks</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>If this error occurrs when you try to import a DataPack,
              then:</p>
            <ol>
              <li>
                <p>Navigate to the Salesforce Developer Console.</p>
              </li>

              <li>
                <p>Click Debug.</p>
              </li>

              <li>
                <p>Click&nbsp;Open Execute Anonymous
                  Window.</p>
              </li>

              <li>
                <p>Run
                  <code>&lt;vlocity_namespace&gt;CorePostInstallClass.runDev2ProdInserts();</code>
                </p>
                <p>For example, if the&nbsp;namespace is <code>vlocity_ps</code>,
                  run&nbsp;<code>vlocity_ps.CorePostInstallClass.runDev2ProdInserts();</code>
                </p>
              </li>

              <li>
                <p>Import the DataPackSettings.json file.</p>
              </li>

              <li>
                <p>Retry the import.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p>Package deployment failure:
              <span class="msgnum">(AccountContactRelation.IsPrimaryRelationship__c) To help you
                complete this action, we’ve queued up a background process. Try again in 3 or 4
                hours. If you still can’t complete this action after that time, contact
                Salesforce Customer Support.</span>
            </p>
            <p style="margin-bottom:0;">The error message may
              contain different objects or field names.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Empty the Salesforce Recycle Bin.</p>
            <ol>
              <li>
                <p>In&nbsp;Salesforce Classic, the Recycle Bin is typically located at the bottom
                  of the navigation panel on the Home page.</p>
                <p>Click&nbsp;Recycle Bin, then click&nbsp;Empty your organization's recycle bin.</p>
              </li>

              <li>
                <p>In&nbsp;Salesforce Lightning, you can use the App Launcher to find the Recycle
                  Bin.</p>
                <p>Click&nbsp;Empty Org Recycle Bin.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p>
              <span class="msgnum">(OrderAppliedPromotion__c.OrderId__c) referenceTo
                value of ‘Order’ does not resolve to a valid sObject
                type</span>
            </p>
            <p style="margin-bottom:0;">The error message may contain different objects or
              field names.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Enable Orders:</p>
            <ol>
              <li>
                <p>From Setup, in the <strong class="uicontrol">Quick Find</strong> box, enter
                  <kbd>Order</kbd>.
                </p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Order Settings</strong> and click
                  <strong class="uicontrol">Enable</strong>.
                </p>
              </li>

              <li>
                <p>Click Save.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">(vlocityomniout) Data Storage Limits Exceeded, Details: Your
              company currently has exceeded its data storage limits including an extra overflow
              buffer.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Open a Salesforce ticket to increase the data storage
              limits.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Field Mapper won't load.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Insurance Post Upgrade Check</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Disable Clickjack Protection and reload Field Mapper:</p>
            <ol>
              <li>
                <p>From Setup, in the <strong class="uicontrol">Quick Find</strong> box, enter
                  <kbd>Session Settings</kbd>.
                </p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Session Settings</strong>. </p>
              </li>

              <li>
                <p>Disable all Clickjack Protection settings.</p>
              </li>

              <li>
                <p>Click Save.</p>
              </li>

              <li>
                <p>Reload Field Mapper to check the JSON file.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">(QuoteRecordPage) Invalid datasource. Encountered
              runtime exception in Apex class: [vlocity_ins.VisualForcePageDynamicPicklist]
              QuoteRecordPage: Invalid datasource. Encountered runtime exception in Apex class:
              [vlocity_ins.VisualForcePageDynamicPicklist]</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation for INS unmanaged package</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Install the INS Spring '20 108.0.1.890.223 minor release or later, turn on
              the <strong class="uicontrol">Cards.EnableVFPicklist</strong>&nbsp;trigger, and set the org
              cache.</p>
            <ol>
              <li>
                <p>Turn on the Cards.EnableVFPicklist trigger:</p>
                <a name="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909048320749"><!-- --></a>
                <ul id="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909048320749">
                  <li>
                    <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                      enter&nbsp;Custom Settings.</p>
                  </li>

                  <li>
                    <p>Click Custom Settings.</p>
                  </li>

                  <li>
                    <p>Click Manage beside <strong class="uicontrol">Trigger
                        Setup</strong>.</p>
                  </li>

                  <li>
                    <p>Click Edit beside
                      <strong class="uicontrol">Cards.EnableVFPicklist</strong>.
                    </p>
                  </li>

                  <li>
                    <p>Click the <strong class="uicontrol">Trigger on</strong> checkbox.</p>
                  </li>

                  <li>
                    <p>Click Save.</p>
                  </li>

                </ul>

                <p>If the trigger is absent:</p>
                <a name="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909053287783"><!-- --></a>
                <ul id="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909053287783">
                  <li>
                    <p>From the Trigger Setup page, click New.</p>
                  </li>

                  <li>
                    <p>In the <strong class="uicontrol">Name</strong> field, enter
                      <kbd>Cards.EnableVFPicklist</kbd>.
                    </p>
                  </li>

                  <li>
                    <p>Click the <strong class="uicontrol">Triggr on</strong> checkbox.</p>
                  </li>

                  <li>
                    <p>C;ick Save.</p>
                  </li>

                </ul>

              </li>

              <li>
                <p>Set the Platform Cache:</p>
                <a name="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909057526901"><!-- --></a>
                <ul id="v_admin_how_to_resolve_known_installation_and_upgrade_issues_28922__uuid-d3badde6-61a0-a84b-83e5-625917e3bd70_procedure-idm231909057526901">
                  <li>
                    <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                      enter&nbsp;<kbd>Platform Cache</kbd>.</p>
                  </li>

                  <li>
                    <p>Click Platform Cache.</p>
                  </li>

                  <li>
                    <p>On the row for <strong class="uicontrol">Vlocity Metedata</strong>, click Edit.</p>
                  </li>

                  <li>
                    <p>In the <strong class="uicontrol">Org Cache Allocation</strong> section, enter
                      <kbd>2</kbd> for 2 MB.
                    </p>
                  </li>

                  <li>
                    <p>Click Save.</p>
                  </li>

                </ul>

              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">(Attribute__c) Unmanaged custom object tab already exists, package upgrade
              cannot create another tab, Details: Attribute__c: Unmanaged custom object tab
              already exists, package upgrade cannot create another tab</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Delete the tab name of any custom Vlocity tabs that already exist in the
              managed package. Do not delete the actual object. The tabs in the managed package
              will replace the custom tabs once the deployment is complete.</p>
            <ol>
              <li>
                <p>From&nbsp;Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box, enter&nbsp;Tabs.</p>
              </li>

              <li>
                <p>Click&nbsp;Tabs. The Custom Tabs page
                  appears.</p>
              </li>

              <li>
                <p>In the&nbsp;<strong class="uicontrol">Custom Object Tabs</strong>&nbsp;section, look for any
                  custom tabs names, which typically start with&nbsp;Vlocity, and delete them.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Custom Relationship Limit Exceeded, Details: Cannot create new relationship.
              Each object can have no more than 40 custom relationships, including Master-Detail
              and Lookup relationships.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Determine which Lookup Relationships you can eliminate or re-work to allow
              the removal of the relationship but keep the functionality.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Invalid type: ContentDistribution, Details: GuestUserRESTController: Invalid
              type: ContentDistribution Variable does not exist: cd, Details:
              GuestUserRESTController: Variable does not exist: cd DML requires SObject or
              SObject list type</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME Upgrade</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sf.content_delivery_about.htm&amp;language=en_US" target="_blank">Set up Content Deliveries</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">On the Promotions tab, the <strong class="uicontrol">Add to Cart</strong> button and the
              <strong class="uicontrol">Delete</strong> button are disabled for all promotions.
            </p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME Upgrade</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>This issue may occur when upgrading from CME Summer '18 release or earlier
              to CME Fall '20. To resolve this issue:</p>
            <ol>
              <li>
                <p>Set the Order Status field:</p>
                <ul>
                  <li>
                    <p>If the <strong class="uicontrol">Order Status</strong> field has a null value and
                      the order is not yet activated, set the <strong class="uicontrol">Order Status</strong>
                      field to <kbd>Ready To Submit</kbd>.</p>
                  </li>

                  <li>
                    <p>If the <strong class="uicontrol">Order Status</strong> field has a null value and
                      the order is activated, set the <strong class="uicontrol">Order Status</strong> field to
                      <kbd>Activated</kbd>.
                    </p>
                  </li>

                </ul>

              </li>

              <li>
                <p>Activate the <strong class="uicontrol">Delete</strong> action icon by running the
                  following code:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">String oiQuery = 'SELECT Id, vlocity_cmt__IsChangesAllowed__c FROM OrderItem WHERE Order.Status = \'Draft\' AND Order.vlocity_cmt__OrderStatus__c = null AND vlocity_cmt__IsChangesAllowed__c = false';
List&lt;OrderItem&gt; oiList = Database.query(oiQuery);
List&lt;OrderItem&gt; toUpdateOIList = new List&lt;OrderItem&gt;();
For (OrderItem oneOI : oiList)
{
    oneOI.vlocity_cmt__IsChangesAllowed__c = true;
    toUpdateOIList.add(oneOI);
}
System.debug('Updating ' + toUpdateOIList.size() + ' OrderItems that are in incorrect state');
update toUpdateOIList;</code></pre>
              </li>

              <li>
                <p>Activate the <strong class="uicontrol">Add to Cart</strong> button by running the
                  following code:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;Order&gt; affectedOrders = [SELECT Id, Status, vlocity_cmt__OrderStatus__c FROM Order WHERE vlocity_cmt__OrderStatus__c = null];

List&lt;Order&gt; modifiedOrders = new List&lt;Order&gt;();

if (affectedOrders != null &amp;&amp; !affectedOrders.isEmpty())
{
    for (Order oneAffectedOrder : affectedOrders)
    {
        
        if (oneAffectedOrder == null || oneAffectedOrder.Status == null)
        {
            continue;
        }
        if (oneAffectedOrder.Status == 'Activated')
        {
            oneAffectedOrder.vlocity_cmt__OrderStatus__c = 'Activated';
			modifiedOrders.add(oneAffectedOrder);          
        }
        else
        {
            oneAffectedOrder.vlocity_cmt__OrderStatus__c = 'Ready To Submit';
            modifiedOrders.add(oneAffectedOrder);   
        }
    }
}

if (modifiedOrders != null &amp;&amp; !modifiedOrders.isEmpty())
{
    update modifiedOrders;
}</code></pre>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p>(Individual.MedicareMarketingConsent__c) Entity not available The Entity
              'Individual' is not found. Contact the vendor for more
              details.</p>
            <p style="margin-bottom:0;">(Individual.NonMedicalMarketingConsent__c) Entity not
              available The Entity 'Individual' is not found. Contact the vendor for more
              details.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Pre-install for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">In Quick Find, search for <kbd>Data
                Protection</kbd> and <kbd>Privacy</kbd> and ensure
              <strong class="uicontrol">Make data protection details available in records</strong> is
              checked.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">FIELD_CUSTOM_VALIDATION_EXCEPTION…</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Post-Upgrade Jobs or Cards/Templates</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Unsupported custom validation is enabled. The customer should review custom
              validation rules and turn off the validation rule long enough to deploy the
              managed package.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Custom permissions on a profile may be overwritten after an
              upgrade.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p style="margin-bottom:0;">Manually reinstate the permissions.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">(Salesforce_Corporate_Logo_RGB) You do not have the level of access
              necessary to perform the operation you requested. Please contact the owner of the
              record or your administrator if access is necessary.</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Ensure Libraries in Salesforce Files is enabled:</p>
            <ol>
              <li>
                <p>From Setup, in the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box,
                  enter&nbsp;<kbd>Salesforce Files</kbd>.</p>
              </li>

              <li>
                <p>Click General Settings.</p>
              </li>

              <li>
                <p>Ensure there is a checkmark in the box beside <strong class="uicontrol">Libraries in
                    Salesforce Files</strong>. If not, click Edit, click the box, and click Save.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">List index out of bounds (While importing Cards and Templates)</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Cards and Templates</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Possible reason: A custom trigger is deleting the attachments that DataPacks
              need to function.</p>
            <p>Check the setting of the <strong class="uicontrol">Attachment
                Trigger</strong>&nbsp;to see if attachments are being deleted and
              exclude&nbsp;vlocity_ins__VlocityDataPack__c&nbsp;from the list.</p>
            <p style="margin-bottom:0;">Ensure there
              are no custom classes that delete attachments.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Error: field is not writeable: Product2.CanUseRevenueSchedule</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">Installation and upgrade for all verticals</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Enable Quantity Scheduling&nbsp;for all products.</p>
            <p style="margin-bottom:0;">Enable Revenue
              Scheduling&nbsp;for all products.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e36 ">
            <p style="margin-bottom:0;">Error: field is not writeable: field 'Name' can not be filtered in a query
              call</p>
          </td>

          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e42 ">
            <p style="margin-bottom:0;">CME install and upgrade</p>
          </td>

          <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d352960e48 ">
            <p>Make data protection details available in records:</p>
            <ol>
              <li>
                <p>From Setup, enter&nbsp;<kbd>Data Protection and Privacy</kbd>&nbsp;in
                  the&nbsp;<strong class="uicontrol">Quick Find</strong>&nbsp;box, and then select&nbsp;Data Protection and Privacy.</p>
              </li>

              <li>
                <p>Click&nbsp;Edit&nbsp;and select&nbsp;Make data protection details available in
                  records.</p>
              </li>

              <li>
                <p>Click Save.</p>
              </li>

              <li>
                <p>Add the&nbsp;Individual&nbsp;field to Lead,
                  Contact, or Person Account page layouts.</p>
              </li>

            </ol>
          </td>

        </tr>
      </tbody>
    </table>