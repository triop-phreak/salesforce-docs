---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1117ea2fabd0d89dd403bc844c4ae346dc00f538056ec4ebffff4640189f6d07
title: Getting Started with Screen Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_screen_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91f92e6fa819ab021706a7f3ae978fd43382f8e546e69c1f2dc25e3ffa596390
description: Create interactive screen flows that guide users through processes by using screen elements, screen components, and other elements to process data.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Getting Started with Screen Flows

Create interactive screen flows that guide users through processes by using screen elements, screen components, and other elements to process data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Screen flow example in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/get_started_screen_flow.png)

## What Makes Screen Flows Unique

Screen flows are like interactive forms that guide users through a process, one step at a time. Think of them as a conversation with your user where you ask questions, collect information, and help them complete a task. For example, create a screen flow to help someone register for an event, submit a support ticket, or order products.

When you build a screen flow, you typically include multiple screens, with each screen focusing on one step or task. Each screen element represents one screen and can include different components, such as name, email, phone, and address.

Unlike other types of flows that run in the background, users can view and interact with screen flows by entering information, making selections, and clicking buttons.

## Understanding Screen Elements

Screen elements are only found in screen flows. When you add a screen element to your flow, you're creating a screen or page that users can view and interact with. Each screen is made up of screen components including individual fields, buttons, and text.

Screen elements collect information from users, or display information. They don't process data on their own. Use other elements or flows to process data. For example, a screen element collects contact information, and then a Create Records element uses that entered data to create a contact record.

A Screen element is like a blank canvas. You add components to this canvas to build the interface for your users. Here's the basic structure:

Screen Element

The container that holds everything contained on one screen of your flow. Learn more about screen elements in [Screen Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen.htm&release=264.0.0&type=5 "Collect information from or display information to a user who runs the flow.").

Screen Components

The individual pieces, such as text boxes and buttons, that you add to the screen.

Navigation Buttons

The footer buttons that users click to move through or pause their instance of the screen flow.

Record Fields (Advanced)

Show or edit fields directly from Salesforce records on your screen. Record fields require that you create a record variable to use fields and then process that record later in the flow. Learn more about record fields in [Adding Record Fields to Flow Screens](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_adding_record_fields_to_flow_screens.htm&release=264.0.0&type=5 "Build flow screens faster by adding fields directly from your Salesforce objects. When you add a record field to a flow screen, its name, data type, help text, requiredness, and, in certain cases, existing values are automatically configured. Record fields use a record variable to determine which fields can be placed on a flow screen and their configuration.").

Screen Actions (Advanced)

Run other flows from within your screen, so users can trigger additional processes without leaving the screen. Learn more about screen actions in [Get or Process Data Within a Screen Element with Screen Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_flow_screen_actions.htm&release=264.0.0&type=5 "Screen actions make your screen elements dynamic by using an autolaunched flow to retrieve or process data. Screen actions reduce the need for you to add elements between screens and reduce the need for users to switch between screens to observe data updates. Because users click though fewer screens, they can finish a screen flow faster. Also, users benefit from screens that react to their interactions, increasing their engagement.").

## Anatomy of a Screen Element

A screen element has three parts.

- The list of available screen components or fields you can add to the screen (1).
- A preview of the screen with the screen components and record fields on it (2).
- The configuration panel (3). If you have the screen element selected, the configuration panel shows the screen properties that control the entire screen. If you have a screen component or record field selected, the configuration panel shows the component's or field's properties.

![Open screen element with components on it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/get_started_screen_element.png)

Learn about configuring a screen element in [Configuring Screen Elements](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_flows_configuring_screens.htm&release=264.0.0&type=5 "Configure the overall screen properties to control what text users see and how users interact with the screen by configuring the header, footer, navigation buttons, and help text.").

## Common Screen Components for Beginners

Screen components are the building blocks of your screens. Here are the most common components for beginners:

Address

A comprehensive component that collects complete addresses with separate fields for street, city, state/province, postal code, and country. This ensures addresses are captured in a structured format.

Checkboxes

Allows users to answer a true or false question. For example, have a checkbox named Married? and the user can click the checkbox if that's true.

Date and Date/Time

Provides a calendar picker for users to select dates or dates with times. Perfect for scheduling or birthdate fields.

Display Text

Shows information to the user. It can show information that you've collected or calculated earlier in the flow, such as a summary of their selections or a confirmation number.

Picklist (Dropdown)

Shows a list of options that users can select from. You can mimic a picklist field on an object, or create your own picklist by using choices.

Email

Collects an email address with built-in validation to make sure that users enter a properly formatted email address (like name@company.com).

Long Text Area

Perfect for collecting longer responses like comments, descriptions, or feedback. Users can type multiple lines of text.

Name

A specialized component for collecting names with separate fields for first name, last name, and optionally middle name and salutation. This ensures consistent name formatting.

Number

Allows users to enter numeric values. You can set minimum and maximum values to ensure valid input.

Phone

Collects phone numbers with a pattern that you set up.

Radio Buttons

Users select just one option from a list. For example, a radio button named What Do You Want For Lunch? with choices of Salad, Sandwich, or Soup.

Text

Allows users to enter a text value. This component is versatile and can be used when the data you want to collect doesn't fit with the other components.

For a complete list of all available standard screen components and their properties, see [Standard Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp.htm&release=264.0.0&type=5 "Salesforce provides several standard screen components that extend the types of input fields available in screens.").

Learn about using choices in screen components in [Choosing Which Choice Resource to Use in Screen Components](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_using_choice_resources_with_flow_screen_components.htm&release=264.0.0&type=5 "Choice resources display selectable options in flow screens. Choice resources can appear as radio buttons, checkboxes, or picklist fields. There are several options for choice resources that you can use, depending on your business need. We recommend using a choice resource only when you can’t use a record choice set or a picklist choice set.").

## How to Plan Your Screen Flow

Before building a screen flow, think about the experience from your user's perspective. Ask yourself these simple questions:

- Who uses this screen flow? Are they comfortable with technology, or do they need extra guidance?
- What information do you want to collect from users? List everything you want to collect, such as names, dates, or preferences.
- What information should you show? Think about what instructions or details users need to complete each step.
- How many steps are in your process? Break your process into logical steps. Each screen should focus on one task or related group of questions.
- What can go wrong? Plan for mistakes, like users entering invalid data or skipping required fields.

## Tips for Designing Your Screen Flow

- Present one step at a time. Don't overwhelm users with too many questions on one screen. Break your process into small, manageable steps.
- Give clear instructions. Use Display Text components to explain what users do on each screen. Write in simple, friendly language.
- Make your screen intuitive for users by organizing the layout of screen components. Learn more in [Customize Screen Style and Layout in a Screen Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_customize_component_and_field_layout_in_screen_flows.htm&release=264.0.0&type=5 "Get the look that you want by changing the style of your entire screen or individual components. Organize your screen components into columns, and adjust component width and vertical alignment to control spacing and positioning. Style changes override the theme styling for your org or Experience Cloud site. If you enter an invalid value for a style property, the screen flow uses your theme’s style property instead.") and [Preview Screen Layout and Styles](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_preview_screen_layout_and_styles.htm&release=264.0.0&type=5 "See how your screen flows appear to users when the flows are added to Lightning Experience and Experience Cloud sites. Ensure that the flows match the look and feel of Lightning Experience or Experience Cloud sites before you activate the flows. Additionally, preview how your screen looks on different screen sizes.")
- Show users where they are in the flow by using stages and a progress indicator. Learn more in [Showing Users Their Progress in a Screen Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages.htm&release=264.0.0&type=5 "Keep your users informed about which stage they’re in and how far they’ve progressed in a screen flow. Create stages to designate steps in the flow, and use a progress indicator to show all the stages and highlight the stage that the user is in.").
- Make important information required. If some of the information you're collecting is required for your business process, make it required. If a screen element has required components on it, the user can't move on to the next step until they complete those components.
- Show each component at the right time. Learn more in [Conditionally Show Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_conditional_visibility.htm&release=264.0.0&type=5 "You can control when screen components appear based on conditions you set with conditional visibility.")
- Show a summary. Before completing the flow, show users a summary screen where they can review what they entered. This helps prevent mistakes and improves data quality.
- Provide helpful error messages. If users enter something incorrectly, show them a clear message explaining what went wrong and how to fix it. Learn more in [Improve Data Quality by Validating User Input](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_validate.htm&release=264.0.0&type=5 "Screen flows are great at reducing manual data entry but it's important that the data you collect is error-free. Make sure your screen flow users are entering information correctly by validating their input.").
- Let users go back. Enable the Previous button so users can go back and change their answers if needed.

## Screen Flow Examples

- [Flow Example: Use an Online Form to Create a Record](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_use_online_form_create_record.htm&release=264.0.0&type=5 "Create a screen flow that collects information about a new opportunity and then automatically creates an opportunity record. For example, on customer calls, your reps scramble to capture notes about customer interest in new products. They often use sticky notes, which are hard to read or get lost. Create an online form embedded on the case record page so they can quickly capture and confirm basic information. When they submit the form, the screen flow creates a new opportunity on the Account record that’s related to the case.")
- [Flow Example: Calculate and Display a Discount on One Screen](https://help.salesforce.com/s/articleView?id=platform.flow_builder_flow_example_calculate_a_discount_in_real_time.htm&release=264.0.0&type=5 "This example creates a single screen flow that uses reactive screen components to let sales reps instantly calculate and view product discounts.")
- [Create a Screen Flow to Register Course Attendees](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_new_course_attendee_screen_flow.htm&language=en_US)
- [Flow Example: Email Contacts that a User Selects on a Screen](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_screen_action.htm&release=264.0.0&type=5 "This example uses an automatically triggered screen action to let users select an account and instantly view or select related contacts—all within a single screen. Then, it sends the selected contacts an email.")

## Next Steps

Now that you have a basic understand screen elements and components, you're ready to start building your first screen flow. The best approach is to:

- Start simple with just 2 or 3 screens
- Use the most common components (Name, Phone, Email, Address)
- Test your flow as a user to make sure that it makes sense
- Add more complexity gradually as you become comfortable

The key to a successful screen flow is putting yourself in your user's position. If it's easy for you to understand and complete, it will be easy for them, too.