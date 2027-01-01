---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17211899127ec3ec46ed8213a90039f7eb6223172bbbff812c18f58a65d30cf0
title: Volunteers for Salesforce Winter '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteers_for_salesforce_release_notes_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteers_for_salesforce_release_notes_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a6adf3233c3c215222dff25d3dfd084a065d988a87a9bc668de754b64e619b9
description: Learn what's in Volunteers for Salesforce (version 3.122) in Winter ‘23.
products:
  - Education
release: "264"
---
# Volunteers for Salesforce Winter '23 Release Notes

Learn what's in Volunteers for Salesforce (version 3.122) in Winter ‘23.

## Changes

We made several security enhancements, which could change what's on a user's screen. If your users aren't seeing what they expect, check to make sure they have access to these fields:

- GW\_Volunteers\_\_Volunteer\_Job\_\_c
    
    - Name
    - GW\_Volunteers\_\_Campaign\_\_c
    - GW\_Volunteers\_\_Display\_On\_Website\_\_c
    - GW\_Volunteers\_\_Volunteer\_Website\_Time\_Zone\_\_c
- Account
    
    - Name
- Contact
    
    - GW\_Volunteers\_\_Volunteer\_Hours\_\_c
    - Email
    - When NPSP is installed
        
        - npe01\_\_AlternateEmail\_\_c
        - npe01\_\_HomeEmail\_\_c
        - npe01\_\_WorkEmail\_\_c
- Campaign
    
    - Name
    - IsActive
    - StartDate
    - RecordTypeId
    - GW\_Volunteers\_\_Volunteer\_Website\_Time\_Zone\_\_c
- GW\_Volunteers\_\_Volunteer\_Hours\_\_c
    
    - GW\_Volunteers\_\_Shift\_Start\_Date\_Time\_\_c
    - GW\_Volunteers\_\_Contact\_\_c
    - GW\_Volunteers\_\_Hours\_Worked\_\_c
    - GW\_Volunteers\_\_Status\_\_c
    - GW\_Volunteers\_\_Start\_Date\_\_c
- GW\_Volunteers\_\_Volunteer\_Shift\_\_c
    
    - GW\_Volunteers\_\_Start\_Date\_Time\_\_c
    - GW\_Volunteers\_\_Duration\_\_c
    - GW\_Volunteers\_\_Volunteer\_Job\_\_c
    - GW\_Volunteers\_\_Description\_\_c