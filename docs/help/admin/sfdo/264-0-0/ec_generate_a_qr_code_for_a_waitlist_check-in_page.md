---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba2d3c84517beef0965b098f0c507ba0f59b54ff75e4aaf150010a75701268e9
title: Generate a QR Code for a Waitlist Check-in Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_generate_a_qr_code_for_a_waitlist_check-in_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_a_qr_code_for_a_waitlist_check-in_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23551856fd01b8f07b01b50ae4e64b2b90d47322fbbd3163d6874493aa555ec6
description: Create a QR code that learners can use to add themselves to the waitlist of a drop in appointment.
products:
  - Education
release: "264"
---
# Generate a QR Code for a Waitlist Check-in Page

Create a QR code that learners can use to add themselves to the waitlist of a drop in appointment.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To create an active waitlist and generate a QR code: | Education Cloud Full Access |

1. Create or select an active waitlist and note the waitlist ID.
2. Generate the QR code for your waitlist check-in page:
    1. On the QR Code component, click **Generate QR Code**.
    2. For the target URL, enter your waitlist check-in page URL and append ?recordId=WaitlistId. For example, if your waitlist check-in page URL is https://www.studentportal.edu/waitlistpage and the waitlist ID is 123abc001, then enter https://www.studentportal.edu/waitlistpage?recordId=123abc001.
        
        The URL is saved in the link field of the waitlist object.
    3. Click **Generate**.
3. If necessary, save the QR code as an image file to print or share.
4. Share the QR code with learners who want to check in to the waitlist for the drop-in appointment.

SEE ALSO:

- [Create Waitlists for a Service Territory](https://help.salesforce.com/s/articleview?id=platform.ls_create_waitlist_for_service_territory.htm&type=5)