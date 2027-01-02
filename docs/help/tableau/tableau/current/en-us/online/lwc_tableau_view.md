---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e87a11e154f16b57c9f8ea33a221719cf35c747b26c295f91c1b2233be1279d0
title: Configure a Tableau View Lightning Web Component
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/en-us/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 165d4b0b2f6e778eb4c346b3680943527d36cafe56005d0438d0cd41b37b6085
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Configure a Tableau View Lightning Web Component

The Tableau View Lightning web component (LWC) allows Salesforce customers to drag and drop embedded Tableau views from Tableau Cloud or Tableau Server onto Salesforce Lightning pages. Tableau View LWC supports embedding on App, Home, and Record pages, as well as Experience Cloud pages.

For instructions to turn on a Tableau LWC, add a trusted URL, set up seamless authentication and host mapping, and add a component to a Lightning page, see [Configuring Tableau Lightning Web Components](https://help.tableau.com/current/online/en-us/lwc_seamless_auth.htm).

When you’ve added a Tableau View LWC to your Lightning page, configure the component fields.

Component field Description <table class="table--plain">
                    <colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Component field</strong></td><td><strong>Description</strong></td></tr><tr><td>URL for the Tableau view</td><td><p>This field is required. Enter the URL for the Tableau View that you want to embed.

						</p><p>To find the URL, open a new tab and find the Tableau view that you want to embed. Select <span class="uicontrol">Share</span>, and then select <span class="uicontrol">Copy Link</span>.

					</p><p><strong>Note</strong>: The URL must be for a view, not a workbook.</p></td></tr><tr><td>Enable Single Sign-On</td><td>Checking this box is required if you’re using token-based authentication.</td></tr><tr><td>Site ID</td><td>This field is required for seamless authentication if there isn’t a host mapping specified for the URL used in the <span class="uicontrol">Tableau view</span> field. If a host mapping exists for the Tableau site, the contents of this field are ignored.</td></tr><tr><td>Show Tabs</td><td>Check the box if you want to show tabs.</td></tr><tr><td>Show Toolbar</td><td>Check the box if you want to show the toolbar.</td></tr><tr><td>Height</td><td>Height in pixels.</td></tr><tr><td>Custom Query Parameters</td><td>Used to add custom parameters and for static filtering of the view. Enter as FieldName=FieldValue (for example, Manufacturer=3M or Region=North).</td></tr><tr><td>UAF Definition Names</td><td><strong>App, Home, and Record pages
</strong><p>
Select from UAF claim definitions configured in the Tableau UAF Claims Definition settings.
</p><p>
To add a definition:
</p><ol><li value="1"><p>Select <span class="uicontrol">Select…</span>.
</p></li><li value="2"><p>Use the arrows to move available definitions to the <span class="uicontrol">Selected </span>field.
</p></li><li value="3"><p>Select <span class="uicontrol">OK</span>.

</p></li></ol><p><strong>Experience Cloud pages
</strong>
</p><p>Enter a comma-separated list of UAF claim definition names. To copy definition names, from the Salesforce app, navigate to the<span class="uicontrol"> Tableau UAF Claims Definition</span> setup page, and select <span class="uicontrol">Copy</span>.</p></td></tr><tr><td>Debug Mode</td><td>Check the box to turn on debug mode.</td></tr><tr><td>Force refresh toggle</td><td>When troubleshooting, you can toggle this checkbox to refresh only this component instead of refreshing the whole Lightning App Builder Page or all components on the Lightning Page.</td></tr><tr><td>Set Component Visibility: Filters</td><td><p>Create filters for when to display the component. For example, you can filter on a specific user, permissions, or device form factor.
</p><p>
						To add a filter:
						</p><ol><li value="1">Select <span class="uicontrol">Add Filter</span>.
					</li><li value="2">Choose <span class="uicontrol">Select </span>to pick a field to filter on.
</li><li value="3">						Complete your selection, and then select <span class="uicontrol">Done</span>.
					</li><li value="4">Select <span class="uicontrol">Done </span>to save your filter.</li></ol><p><strong>Important</strong>: You must enter field names as they are defined in the data source. For example, if the data source is in English, but the data source fields are translated to Japanese for a user, the user must enter the original English field name.</p></td></tr></tbody></table>

### Fields available only on Record pages

The following fields make it possible to dynamically filter on up to two fields. For example, you can filter on "Account ID" using the checkbox and "State/Province" using the advanced filters.

Component field Description

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Component field</strong></td><td><strong>Description</strong></td></tr><tr><td>Filter on Record ID</td><td>Used for dynamic filtering of the view using the Record ID. The name of the field in the data source for the view must match the format “Record Type ID” and is case sensitive. For example, if the Lightning page is for Account records, the field in the view must be named “Account ID”.</td></tr><tr><td>Tableau Dynamic Filter Name</td><td>Used for dynamic filtering using a specific field from the current record. Enter the name of the field in the data source for the view.</td></tr><tr><td>Salesforce Dynamic Filter Value</td><td>Used for dynamic filtering using a specific field from the current record. Select the corresponding field on the Salesforce record.</td></tr></tbody></table>

## Tableau View component troubleshooting

From the page that contains the Tableau View Lightning web component, select the gear icon, and then select Edit Page.

1. Click on the Tableau View Lightning web component to open the property editor.
2. Confirm that the **URL for the Tableau view** field contains a valid URL for a Tableau view (not a workbook). Open the Share dialog for a Tableau view, and then choose Copy Link.
3. The checkbox for Enable Single Sign-On must be selected.
4. Verify the Site ID field if no host mapping has been saved for this site. **Note**: The Site ID field is ignored if a host mapping is defined for the site.

- For Tableau Cloud, the field must be populated with the Site ID copied from the embedded Tableau view Share dialog.
- For Tableau Server, the field must be empty.

For other Tableau LWC and seamless authentication information and troubleshooting, see [Configuring Tableau Lightning Web Components](https://help.tableau.com/current/online/en-us/lwc_seamless_auth.htm).