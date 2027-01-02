---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6cf07524f658e2d9e2d44909efbe9853b957f12fbbc5c43b9cb90463963b54b
title: Add Field Sets to Quote and Quote Line Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-add-fields-to-quote-and-quotelineitems.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-add-fields-to-quote-and-quotelineitems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d03deb6da532938f09954bfb051f21ac4a10189053eedc5e4989e8ef6cd3553
products:
  - Industry Solutions
---
# Add Field Sets to Quote and Quote Line Items

To update any fields other than the fields in the preceding list, you can create a field set on Quote for Quote field updates and QuoteLineItems for Quote Line Items field updates. The field set name and label should match QuoteAllowedFieldSet for Quote and QuoteItemAllowedFieldSet for Quote Line Items respectively..

1.  From Setup, click **Object Manager**. In the Quick Find box, enter `Quote` and then select **Quote**.

2.  Click **Field Sets**.

3.  Click **New**, add a field set with the field label as either QuoteAllowedFieldSet or QuoteItemAllowedFieldSet

4.  Add a custom field allowed by SF Field Data security to the fieldset.

5.  Verify the new custom field:

    1.  Use the Create Cart API to create a new basket and save the CartContextKey.

    2.  Call the Create Cart API again using the CartContextKey and the new fieldset as shown using REST Explorer below:![Create a Field Set](https://developer.salesforce.com/docs/media/fieldset.png)
