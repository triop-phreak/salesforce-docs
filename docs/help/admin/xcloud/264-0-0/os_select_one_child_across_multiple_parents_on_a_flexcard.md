---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85256d848b6422fd6464af6c16aaaf098c332e38b2daebad8fa84ebc918bf7bd
title: Select One Child Across Multiple Parents on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_select_one_child_across_multiple_parents_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_select_one_child_across_multiple_parents_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7cd4eb8e61d12568bf44675c51e58a6571f844a80b4e7b21434bf2bf29cc1ac
description: For the managed package runtime, enable users to only select one child card from all child cards across multiple parents with the Select Cards action and the resetselectedcards event. Users can reset just the child cards across multiple parents, or reset all child cards and selectable parent cards as well.
products:
  - Omnistudio
release: "264"
---
# Select One Child Across Multiple Parents on a Flexcard (Managed Package)

For the managed package runtime, enable users to only select one child card from all child cards across multiple parents with the Select Cards action and the `resetselectedcards` event. Users can reset just the child cards across multiple parents, or reset all child cards and selectable parent cards as well.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This feature extends the Select Cards action.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

Example: Schedule an Appointment

You want to create a Flexcard that enables healthcare customers to schedule their own appointments.

Create a parent Flexcard that lists all available providers. Embed a child Flexcard that lists the provider's available appointments.

In the child Flexcard, add an actionable element that executes sequential actions that triggers a pubsub event followed by a custom event. From the pubsub event listener, execute the custom event that resets all selected appointments. From the custom event listener, execute sequential actions that first selects a new appointment time, then updates an Omniscript with the selected data.

When a user selects an appointment time (a child card), all other selected times are reset across all providers (parent cards).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254254e70">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d254254e70 ">
              <p style="margin-bottom:0;">Available beginning Spring '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a child Flexcard.
2. From the Build panel, drag onto the canvas an actionable element that the user clicks to select the child card, such as an Action or Block element.
3. To clear selected child cards, create an action to trigger the event that deselects all selected child cards. For example, clear all selected appointments across all healthcare providers. Perform the following tasks:
    
    1. In the Actions section of the Properties panel, select Event as the **Action Type** and Pubsub as the **Event Type**.
    2. Enter a **Channel Name**, such as makeappointment.
    3. Enter an **Event Name**, such as clearprevappt.
4. To create the event listener that listens for this event, click **\+ Add New** in the **Event Listener** section of the Setup panel and perform the following tasks:
    
    1. Enter the same values for **Event Type**, **Channel Name**, and **Event Name** from the previous steps.
    2. Under **Actions**, create a custom event action whose **Event Name** is `resetselectedcards`.
    3. To reset child cards across all parents, select **Bubbles**, and confirm **Composed** is not selected.
    4. If your parent Flexcard has selectable elements, and you want to enable users to reset selected items on both parent and child cards, select **Composed** as well as **Bubbles**. For example, if the user must select the doctor first before selecting the appointment, both the doctor and the appointment are reset when the user selects a new appointment
    5. Click **Save**.
5. To create a subsequent action that selects a new child card, perform the following tasks on the same actionable element from step 3:
    
    1. Select **\+ Add New** in the Actions section of the Properties panel to create a sequential action.
    2. Select Event as the **Action Type** and Custom as the **Event Type**.
    3. Enter the **Event Name** such as selectappt.
    4. Select **Bubbles** and confirm **Composed** is not selected
6. To create the event listener that listens for the custom event, click **\+ Add New** in the **Event Listener** section of the Setup panel and perform the following tasks:
    
    1. Enter Custom as the **Event Type** and enter the **Event Name** from your custom event action.
    2. Under **Actions**, select Card as the **Action Type** and Select Cards as the **Type**.
    3. In **Selected Cards List Name**, enter a name for the array that holds the selected card data, such as appointment.
    4. Configure other properties for the Select Cards action.
    5. To configure a sequential action that updates an Omniscript with the selected card's data, click **\+ Add New**.
    6. Select **Update Omniscript** as the **Action Type**.
    7. In the **Input Parameters** section, click **\+ Add New**. In the **Key** field, enter a name of the data node to pass to the Omniscript. For example, selectedappointment.
    8. In **Value**, enter the name entered in **Selected Cards List Name** as a merge field. For example, **{appointment}**.
    9. Click **Save**.
7. Activate the Flexcard.
8. Create or open a parent Flexcard and drag the Flexcard element from the Build panel onto the canvas.
9. Click into **Flexcard Name** and select the child Flexcard created in step 1.
10. To preview and test your Flexcard before publishing, click the Preview tab.
    
    Select a child card, such as an appointment time. Then select another one. When you select a new child card, any previously selected child card on any parent card is unselected. If **Composed** is selected with **Bubbles**, if there are any selectable items on the parent Flexcard, those are reset as well when a child is selected.
11. In the Setup panel, select **Omniscript Support**.
12. Activate your Flexcard before embedding it as a custom LWC into an Omniscript.