---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88cc5bd3e7f888a78edbb848b47a00753b5776830f4b3a472b372480537da47
title: Working with the Template Designer and Card Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_working_with_the_template_designer_and_card_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_working_with_the_template_designer_and_card_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82157b42f89eb6b902f53ab7925c024611a3ae665f038b7f9d24235f5bc6be3
description: For the managed package runtime, customize the look of card layouts, card states, and flyouts by creating or editing templates in the Template Designer.
products:
  - Omnistudio
release: "264"
---
# Working with the Template Designer and Card Designer (Managed Package)

For the managed package runtime, customize the look of card layouts, card states, and flyouts by creating or editing templates in the Template Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Beginning with the Summer '19 release, Vlocity supports Salesforce's Lightning Web Components programming model with Vlocity Lightning Web Components. For more information about customizing Cards with Vlocity Lighting Web Components, see [Creating Custom LWC Card Templates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_custom_lwc_card_templates.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.").

See [Base UI and Card Templates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_base_ui_and_card_templates.htm&release=264.0.0&type=5 "For the managed package runtime, the following tables list the base templates that are available for use with Vlocity Cards. When editing a template, it’s best practice to clone the existing template first and to edit the cloned version."). In the Card Designer, assign templates to [layouts](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_card_layout_using_card_designer.htm&release=264.0.0&type=5 "For the managed package runtime, create a card layout to build visual components to your customer interactions by adding data, enabling actions, and using custom or Vlocity templates to determine the look and feel."), [states](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_state_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add card states to display data fields from the card or card layout data source, to present different interactions and layouts based on specified conditions, to add actions, and to add flyouts to display additional information about a record. For example, for cards displaying past due policy information, use a card state template, and display actions, fields, and flyouts different from those on cards displaying information for active policies in good standing."), or [flyouts](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_flyout.htm&release=264.0.0&type=5 "For the managed package runtime, create a flyout to display additional information about the record displayed on the card when you click the card. For example, a flyout can display information from long text strings that do not fit in the standard card field, or data from child records, such as open cases for an account, or additional actions.").

In a card layout, cluster related cards into distinct visual areas called zones. See [Creating Zones (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_zones.htm&release=264.0.0&type=5 "For the managed package runtime, zones enable you to arrange the information on a card layout into sections. Create zones in the Template Designer, add the zones to a layout in the Card Designer, then add cards or nested layouts inside the zones.").

To populate card layouts and cards with data, bind them to [data sources](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_data_sources_for_cards_components.htm&release=264.0.0&type=5 "For the managed package runtime, configure a data source on a card, layout, or flyout to retrieve data from a Salesforce object or an external database. Display the returned data on cards in a layout or flyout.") and [actions](https://help.salesforce.com/s/articleView?id=xcloud.os_using_actions_with_cards.htm&release=264.0.0&type=5 "For the managed package runtime, cards use Vlocity Actions, OS Actions, and Custom Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, and so on.") in the Card Designer.

To insert fields populated from data sources into cards, create placeholders. See [Creating a Placeholder (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_placeholder.htm&release=264.0.0&type=5 "For the managed package runtime, create placeholders in the Template Designer to insert additional fields into card states in the Card Designer. For example, to add a unique title for escalated case cards, select the card-active-placeholders-slds card template, and enter Escalated for the value of the Title placeholder.").

To enable cards to change their appearance dynamically, configure the card states. See [Card States (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_card_states.htm&release=264.0.0&type=5 "For the managed package runtime, cards have states. Each state displays a list of fields from either the layout or the individual card data source, plus a list of Vlocity Actions. You can also associate each state with a flyout, an extended version of a card with supplemental data displayed in a larger area.").

- **[Cards Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can use the Cards Designer to interactively create and configure layouts, zones, cards, flyouts, and card states.
- **[Template Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_template_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity Templates provide the structure for Omniscript elements and Cards Framework components, such as a layout that includes the associated cards and card states. The template enables you to work directly with HTML to provide organizational structure, CSS/SASS to provide style, and AngularJS to loop through data from data sources.
- **[Creating a Card Layout Using Card Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_card_layout_using_card_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create a card layout to build visual components to your customer interactions by adding data, enabling actions, and using custom or Vlocity templates to determine the look and feel.
- **[Configuring Card Layout Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_card_layout_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure card layout properties.
- **[Creating a Template with the Template Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_template_with_the_template_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize the layout of a card state or card layout by creating custom templates for Omniscript elements or Cards Framework components with the Vlocity Template Designer.
- **[Comparing the Differences Between Templates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_comparing_the_differences_between_templates.htm&release=264.0.0&type=5)**  
    For the managed package runtime, view two templates or two template versions side by side in the Template Designer to compare the differences between them and make changes to one.
- **[Vlocity Layouts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_layouts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity layouts consist of rectangular canvases that act as containers for cards. Cards display information and clickable actions to support efficient navigation through complex CRM interactions.
- **[Viewing Available Layouts on the Vlocity Cards Tab (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_available_layouts_on_the_vlocity_cards_tab.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Vlocity Cards tab displays all of the layouts that can contain cards.
- **[Card States (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_card_states.htm&release=264.0.0&type=5)**  
    For the managed package runtime, cards have states. Each state displays a list of fields from either the layout or the individual card data source, plus a list of Vlocity Actions. You can also associate each state with a flyout, an extended version of a card with supplemental data displayed in a larger area.