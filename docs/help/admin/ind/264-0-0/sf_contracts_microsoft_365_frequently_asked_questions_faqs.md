---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab92ce87bb5e53b16563f257ec7b85954cbfd1b2d15485dc328ed13684236df7
title: Microsoft 365 Frequently Asked Questions (FAQs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_microsoft_365_frequently_asked_questions_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_microsoft_365_frequently_asked_questions_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f51f76851df4c5b9feb25e0bd63dd2ba119948ed284e952b00eb6fb1917293bf
description: This document provides answers to the common questions about integrating Salesforce Contracts with Microsoft 365 and Azure.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Microsoft 365 Frequently Asked Questions (FAQs)

This document provides answers to the common questions about integrating Salesforce Contracts with Microsoft 365 and Azure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48007e38">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48007e41">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Integration</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Why must I integrate Salesforce Contracts with Azure? </td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Integrate Salesforce Contracts with Microsoft 365 Azure to enable document editing and
                collaboration in Word. Azure provides the secure connection required for this integration.
                With the integration users can: </p>
              <ul>
                <li>Design and maintain contract templates by using Microsoft Word.</li>

                <li>Create and edit contract documents by using familiar Word features within the Microsoft
                  365 environment.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Can Salesforce Contracts work without Azure?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Yes, Salesforce Contracts works without Azure, but with limited capabilities. Without
                Azure integration, you can: </p>
              <ul>
                <li>Create and manage document templates in Salesforce by using Omnistudio or the
                  Salesforce Core tools.</li>

                <li>Download documents for offline editing and review.</li>

                <li>Upload updated versions manually and maintain multiple versions in Salesforce.</li>

              </ul>
              <p>Azure and Microsoft Word 365 integration is required to use these advanced features.</p>
              <ul>
                <li>Edit documents online.</li>

                <li>Insert Salesforce data, such as clauses, into documents.</li>

                <li>Perform internal and external collaborative redlining.</li>

                <li>Automatically reconcile and save the changes back to Salesforce.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Do customers purchase an Azure license, or does Salesforce manage it?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Salesforce doesn't manage or supply Microsoft 365 or Azure licenses. Customers are
                responsible for setting up and maintaining their own Microsoft licensing for the
                integration. Customers must: </p>
              <ul>
                <li>Have a Microsoft Azure account.</li>

                <li>Provide an Office 365 E1 license (or later) for users who need the integration.</li>

                <li>Handle license setup and renewal directly with Microsoft.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Setup and Configuration</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What main setup steps are required to integrate Salesforce Contracts with
              Azure?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>To integrate Salesforce Contracts with Microsoft 365 and Azure, follow these steps. </p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_microsoft_azure_app.htm&amp;type=5&amp;language=en_US" target="_blank">Configure a Microsoft Azure App</a>.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_auth_provider_for_microsoft_app.htm&amp;type=5&amp;language=en_US" target="_blank">Configure an Auth Provider in Salesforce</a>.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_sf_connector_for_word_add-in_app.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Named Credential in Salesforce</a>.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_site.htm&amp;type=5&amp;language=en_US" target="_blank">Create a SharePoint Site</a>.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_contracts.htm&amp;type=5&amp;language=en_US" target="_blank">Configure External Document Storage for
                    Contracts</a>.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_deploy_salesforce_contracts_connector_for_word_add-in_app_to_users.htm&amp;type=5&amp;language=en_US" target="_blank">Deploy the Salesforce Contracts Connector for
                    Word Add-in</a>.</li>

                <li>(Optional) <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_sf_connector_for_word_add-in_app_into_microsoft_365_word.htm&amp;type=5&amp;language=en_US" target="_blank">Insert the Add-in into Microsoft
                    Word</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Do you have a quick way to execute the integration setup steps?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Yes. Salesforce provides a guided setup to help you configure Microsoft 365 and Azure
                integration quickly and accurately. The guided setup: </p>
              <ul>
                <li>Streamlines the configuration of the Azure App, Auth Provider, and Named
                  Credential.</li>

                <li>Includes step-by-step instructions with embedded help and walkthrough videos.</li>

                <li>Validates your entries to reduce setup errors.</li>

                <li>Can be launched from Salesforce Setup by selecting <strong class="uicontrol">Microsoft 365 and Azure
                    Integration</strong>.</li>

              </ul>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Microsoft 365 and Azure Integration Using Guided
                  Setup.</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How do we set up Auth Provider and Named Credentials for the Microsoft 365
              integration?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">You must manually create Auth Provider and Named Credentials in Salesforce. They
              aren't created through any automated component or wizard. This manual setup process is
              common across most Salesforce integrations and isn't specific to Microsoft 365. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Configure_an_Auth_Provider_for_Microsoft_App.htm&amp;type=5&amp;language=en_US" target="_blank">Configuring an Auth Provider for Microsoft
                App</a>.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Roles and Access</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What is the Connected App on Azure?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>This is the application you register in Microsoft Azure Active Directory for the
                integration. It: </p>
              <ul>
                <li>Acts as Salesforce's identity within Azure.</li>

                <li>Salesforce to request access to Microsoft 365 resources such as SharePoint and
                  OneDrive.</li>

                <li>Is identified by a Client ID and secured with a Client Secret.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Why is a specific Salesforce user required for the Azure integration, and what
              permissions must I have?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>The integration user authenticates with the Named Credential that connects to Azure. This
                user: </p>
              <ul>
                <li>Must be the person who created the Azure app</li>

                <li>Is used by Salesforce to generate access tokens from Azure.</li>

                <li>Enables the Microsoft Word Add-in to access and work with Microsoft 365 files.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What is the required Azure integration user profile for authenticating the
              Salesforce-Azure connection?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>You must create a dedicated Azure user with the right level of access for
                authenticating the Salesforce integration. The integration user: </p>
              <ul>
                <li>Must be restricted from general access—no other employees in your org should
                  use this account.</li>

              </ul>
              <p style="margin-bottom:0;">This setup ensures secure and consistent authentication for the
                integration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Can we restrict access to specific contract clauses based on user roles?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">Yes. Document Clause Sets and Clause records are Salesforce objects. You can apply
              record-level and field-level sharing rules, as in the case of any other standard or custom
              object. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_sharing_settings_for_clause_sets_and_clauses.htm&amp;type=5&amp;language=en_US" target="_blank">Define Sharing Settings for Clause Sets and
                Clauses</a>.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Permissions and Security</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What privileges are required by the Connected App and why?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>The Connected App (Azure AD application) requires Microsoft Graph API permissions so
                the Salesforce Contracts Add-in for Word works seamlessly.</p>
              <p>To configure with admin
                or higher privileges, the Azure app requires write permissions:</p>
              <ul>
                <li>Files.ReadWrite.All<ul>
                    <li>Enables the app to save and open document templates and contracts from
                      OneDrive.</li>

                  </ul>
                </li>

                <li>Sites.Read.All<ul>
                    <li>Lets the Add-in access and manage documents in SharePoint collaboration
                      sites.</li>

                  </ul>
                </li>

                <li>User.ReadWrite.All<ul>
                    <li>Lets the connected app create user extensions, which store identifiers for
                      linking users to the correct Salesforce organization.</li>

                  </ul>
                </li>

                <li>Directory.Read.All<ul>
                    <li>Provides access to directory data (such as users and groups) — used for
                      user mapping and access control.</li>

                  </ul>
                </li>

                <li>openId and offline_access<ul>
                    <li>Secures user authentication and to maintain session tokens.</li>

                  </ul>
                </li>

                <li>mail.send<ul>
                    <li>Enables the Add-in to send notification emails if required.</li>

                  </ul>
                </li>

              </ul>
              <p>To configure with minimum privileges, the Azure app requires only read
                permissions. No write access is needed:</p>
              <ul>
                <li>Sites.Selected<ul>
                    <li>Restricts the app to access only explicitly approved SharePoint sites
                      rather than the entire tenant. This permission can be used to replace
                      Files.ReadWrite.All for added security. This ensures the app can write to
                      specific sites configured via the graph explorer without granting global
                      file permissions.</li>

                  </ul>
                </li>

                <li>User.ReadBasic.All<ul>
                    <li>Grants the app permission to read a limited set of non-sensitive profile
                      properties such as displayName, mail, photo, userPrincipalName of all users
                      in your organization on behalf of the signed-in user.</li>

                  </ul>
                </li>

                <li>User.Read<ul>
                    <li>Provides full profile access and allows reading the signed-in user’s
                      profile (name, email, ID). Typical default scope for apps requiring user
                      identity and portrait. Allows limited access needed for auth and
                      personalization contexts.</li>

                  </ul>
                </li>

                <li>openId and offline_access<ul>
                    <li>Secures user authentication and to maintain session tokens.</li>

                  </ul>
                </li>

              </ul>
              <p style="margin-bottom:0;">These permissions support seamless document flow between Salesforce and
                Microsoft 365. Users collaborate and edit documents in Word, and Salesforce
                remains the system of record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Why does the integration app require the User.ReadWrite.All permission?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>The User.ReadWrite.All permission allows the app to write extensions for all users,
                not just the one who authenticated. The Microsoft 365 integration: </p>
              <ul>
                <li>Uses a single Microsoft account to authenticate named credentials.</li>

                <li>Needs this permission to write extensions for every user who opens the Add-in.</li>

                <li>Can't function properly with only User.ReadWrite, which limits access to the current
                  user.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Why does the app require the Files.ReadWrite.All permission?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">The Files.ReadWrite.All permission allows the app to write files to OneDrive or
              SharePoint on behalf of all users. This access is required to support features such as
              saving and updating documents through the integration.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Are there any workarounds available to avoid the permissions?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>No. The Microsoft Graph API permissions are required for the Salesforce Contracts
                integration with Word 365 to function as designed. Key points: </p>
              <ul>
                <li>There are no workarounds to avoid the required Azure app permissions.</li>

                <li>The integration depends on Microsoft Graph API for secure access to OneDrive,
                  SharePoint, and user data.</li>

                <li>These permissions are required to: <ul>
                    <li>Copy files between Salesforce and OneDrive or SharePoint.</li>

                    <li>Modify the user extensions used for authentication.</li>

                    <li>Create or access SharePoint sites for storing documents.</li>

                  </ul>
                </li>

              </ul>
              <p>Other options if you don't require Word 365 integration:</p>
              <ul>
                <li>Use the desktop version of Microsoft Word for offline editing.</li>

                <li>Consider third-party document management solutions with different integration
                  models.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Extension Management</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What information does the Microsoft 365 integration store in extensions?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>The Microsoft 365 integration extension stores linked Salesforce organization details: </p>
              <ul>
                <li>Organization's web addresses (URLs).</li>

                <li>Single Sign-On (SSO) web addresses used for logging in securely.</li>

                <li>Active Organization: Web address of your most recently accessed Salesforce
                  org.</li>

                <li>First-Time User status: Tracks if you're using the Add-in for the first
                  time.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How does the Microsoft 365 integration use extensions?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>When you open the Microsoft 365 Add-in, the integration:</p>
              <ul>
                <li>Checks whether there's stored information linking your document to a
                  Salesforce org.</li>

                <li>Retrieves your stored Salesforce org details such as active and linked
                  orgs.</li>

                <li>Initiates the authentication process by using these org details.</li>

                <li>Verifies whether the current document matches the active Salesforce org:<ul>
                    <li>If it matches, you can continue using the Add-in.</li>

                    <li>If it doesn't match, you're prompted to switch to another linked
                      Salesforce org, and the verification is repeated.</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">When are Microsoft 365 integration extensions created?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Extensions are created when you open a document in an external editor for the first
                time and no extension exists. The Microsoft 365 integration: </p>
              <ul>
                <li>Checks if an extension already exists.</li>

                <li>Communicates with the configured Microsoft Azure app to create the extension for your
                  Microsoft account.</li>

                <li>Requires the Azure app to have the correct permissions to write the extension.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Storage Behavior</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How are SharePoint and OneDrive used?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>SharePoint is used as a centralized repository for:</p>
              <ul>
                <li>Storing contract documents and templates from Salesforce Contracts.</li>

                <li>Organizing files in a dedicated SharePoint site for structured access.</li>

                <li>Collaborating across teams with version control and shared access within Microsoft
                  365.</li>

              </ul>
              <p>OneDrive is used for temporary file handling and online editing.</p>
              <ul>
                <li>Temporarily stores documents when a user initiates editing in Microsoft Word 365.</li>

                <li>Allows real-time editing of documents from Salesforce.</li>

                <li>Saves the changes back to Salesforce after the document is checked in.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Does the document remain in SharePoint until redlining and check-in are complete?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">Yes. The document stays in SharePoint while edits are in progress and until it's
              checked in. If redlining happens over multiple iterations, each editing cycle is treated as
              a separate document.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Are documents temporarily stored in SharePoint during check-out from CLM?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">Yes. Documents are temporarily held in SharePoint or OneDrive during editing.
              Salesforce is the source of truth after checking the documents back in.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Are SharePoint documents linked or related to each other?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">No. Each document stored in SharePoint is independent and not linked to other
              documents. Salesforce remains the source of truth, and documents stay in the SharePoint
              folder that you configured for external storage. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_external_document_storage_for_contracts.htm&amp;type=5&amp;language=en_US" target="_blank">Configure External Document Storage for
                Contracts</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Does Salesforce delete documents from SharePoint after check-in?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">No. Salesforce doesn't automatically delete documents. Customers must manually manage
              deletions or automate cleanup based on SharePoint retention policies. See <a href="https://learn.microsoft.com/en-us/purview/retention-policies-sharepoint" target="_blank">Learn about retention for SharePoint and
                OneDrive</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Does deleting a contract record from Salesforce Contracts automatically remove the corresponding document from OneDrive?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>No. Deleting a contract record in Salesforce doesn't remove the related file from
                OneDrive automatically. Key points: </p>
              <ul>
                <li>Files remain in OneDrive even after the contract record is deleted.</li>

                <li>If needed, you must remove the files manually or use automated cleanup jobs in OneDrive
                  or Microsoft 365.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Word Add-in Functionality</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What is the Microsoft Word 365 Add-in used for?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Users can work with contract documents in Microsoft Word while staying connected to
                Salesforce by using the Salesforce Contracts Connector for Word Add-in. With the
                Add-in, users can:</p>
              <ul>
                <li>Design and maintain templates directly in Word by using its formatting
                  tools.</li>

                <li>Open and edit contract documents pulled from Salesforce.</li>

                <li>Insert Salesforce data, including clauses from the Clause Library.</li>

                <li>Save the changes back to Salesforce.</li>

                <li>Use Contracts AI to draft clauses in Word.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">What is the role of the Microsoft Word 365 Add-in if files already move from
              Salesforce to OneDrive without it?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Files are automatically moved from Salesforce to OneDrive or SharePoint after you set
                up the Microsoft Azure connection. The Add-in isn't required for this step. However,
                the Add-in is required to: </p>
              <ul>
                <li>Pull data from Salesforce into the document.</li>

                <li>Create sections inside the document.</li>

                <li>Add and track internal and external reviews.</li>

                <li>Reconcile the document and push the final version back to Salesforce.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How is the Microsoft Word 365 Add-in deployed?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Salesforce administrators deploy the Salesforce Contracts Connector for Word Add-in
                centrally through the Microsoft 365 admin center. Deployment steps: </p>
              <ul>
                <li>Upload the Add-in manifest file provided by Salesforce to the Microsoft 365
                  admin center.</li>

                <li>Assign the Add-in to all users or specific groups as needed.</li>

              </ul>
              <p>After the Microsoft Add-in is deployed, users can: </p>
              <ul>
                <li>Open Microsoft Word 365.</li>

                <li>Click More Options, and then select Salesforce Contracts Connector for
                  Word.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How often is a new version of the Microsoft Add-in made available by
              Salesforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">
              <p>Salesforce doesn't publish a fixed schedule for updates to the Salesforce Contracts
                Connector for Word Add-in. Here's what to expect.</p>
              <ul>
                <li>Major updates often align with Salesforce's seasonal release cycles (Spring,
                  Summer, Winter).</li>

                <li>Minor patches or fixes are often released more frequently, depending on
                  need.</li>

              </ul>
              <p>Release announcements are typically shared through: </p>
              <ul>
                <li>Salesforce release notes.</li>

                <li>Microsoft AppSource listing for the Add-in.</li>

              </ul>
              <p style="margin-bottom:0;">For the latest version and update details, regularly check these
                sources.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Redlining</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Does document comparison show who made the changes during redlining?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">No. Document comparison highlights content changes but doesn't show who made
              them—Salesforce doesn't track user names in comparison results. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_compare_contract_document_from_microsoft_365_editor.htm&amp;type=5&amp;language=en_US" target="_blank">Compare Two Versions of a Contract Document from the
                Microsoft 365 Editor</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">How can I track who made the changes during redlining?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">Use non-private mode during external redlining and make sure that Microsoft's Track
              Changes is turned on. When users return the document, you can see who made each
              change and when. See<a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_online_external_review.htm&amp;language=en_US&amp;type=5" target="_blank"> Initiate Non-Private External Review</a> and
              <a href="https://support.microsoft.com/en-us/office/track-changes-in-word-197ba630-0f5f-4a8e-9a77-3712475e806a#trackchanges=web" target="_blank">Track changes in Word</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Can internal or external users access Salesforce clauses via the Add-in during
              redlining in Microsoft 365?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">Internal users with access to Salesforce and the clause library can use the Add-in to
              view and insert clauses during redlining. External users can't access Salesforce
              data or the clause library through the Add-in. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_authoring.htm&amp;type=5&amp;language=en_US" target="_blank">Contract Authoring in Microsoft 365
                Editor</a>.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d48007e38 d48007e41 "><strong>Document Signing</strong></td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e38 ">Why are DocuSign signatures overlapping the tags in my template?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d48007e41 ">This usually happens when the anchor tag in your template doesn't match the token
              defined in the DocuSignAnchorTabSetting. To place signatures correctly, make sure that the
              same token is used in both the template and the anchor tab setting. A mismatch can prevent
              proper placement and cause the signature to appear over the tag. See <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_docusign_configuration_settings_for_generic_documents.htm&amp;type=5&amp;language=en_US" target="_blank">DocuSign Configuration Settings for Generic
                Documents</a>.</td>

          </tr>
        </tbody>
      </table>