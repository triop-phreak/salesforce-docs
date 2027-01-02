---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02504a4a2700f06749750566908ac7ff3232f986e9111dadaef0091d65519cfe
title: ContactsService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/contactsservice/use-contactsservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0468b07b1c3c1bb5473529f9d7d523b9d013621aad5ff4a870fa5083fae2e91
products:
  - Mobile App
---

# ContactsService User Experience

Your component can deliver any user experience you desire, but there’s a common flow for any component that imports or exports contact data.

1.  A Lightning web component displays a button (or other user interface control) to start a process that uses contacts data.
2.  When the button is tapped, ContactsService opens a list view for the user to select any number of contacts from the device’s native contacts list.

    ![Lightning web component opens device contacts](https://developer.salesforce.com/media/mobile-offline/contactsservice_ux_step_2.png)

3.  After the desired contacts are selected, tap the “check” icon or **Done** button to continue.

    ![Lightning web component displays selected contacts](https://developer.salesforce.com/media/mobile-offline/contactsservice_ux_step_3.png)

4.  Your Lightning web component receives the data from the selected contacts. Your component can display additional user interface controls to further process the contacts, add the contacts to Salesforce, or otherwise apply whatever custom logic your business process requires.
