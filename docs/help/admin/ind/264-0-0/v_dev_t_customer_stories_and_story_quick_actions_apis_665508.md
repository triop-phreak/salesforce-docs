---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cb8b3bfd84e6ab32bf9cf1b7e263022b1b53f4277d47aaded6a05356c8ba6ab
title: Customer Stories and Story Quick Actions APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_customer_stories_and_story_quick_actions_apis_665508.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_customer_stories_and_story_quick_actions_apis_665508.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8f1106aed6cdd7379a09cf532761ddfe5ee2f0c21f389afa0f6c552e73eb3a
description: A story is a timeline of anything Salesforce logs for each customer or account. For a specified parent object, stories show the child objects in chronological order on one page. The Stories APIs get that information to display. Without these APIs, you would have to run multiple queries to get all of the child objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Customer Stories and Story Quick Actions APIs

A story is a timeline of anything Salesforce logs for each customer or account. For a specified parent object, stories show the child objects in chronological order on one page. The Stories APIs get that information to display. Without these APIs, you would have to run multiple queries to get all of the child objects.

For more information, see Vlocity Customer Story.

A customer story parent object, such as Contact, can have many story objects. When a story object enables a quick action, this story object can be created for the parent object. For example, Contact has Case, Note, Event, Task, and Opportunity as story objects. Note, Event, and Task story objects are enabled as quick actions.

The Customer Stories and Story Quick Actions APIs include the following:

- **[Get Next Stories](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_next_stories_665516.htm&release=264.0.0&type=5)**  
    Get the next page or list of stories for a Contact, Account, or any top-level object.
- **[Get Stories](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_stories_665615.htm&release=264.0.0&type=5)**  
    Get an initial list of stories for a Contact, Account, or any top-level object. Give it a top-level object ID and it returns the child objects for that ID.
- **[Get Stories for Days](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_stories_for_days_665687.htm&release=264.0.0&type=5)**  
    Get a list of stories for a user or an Account, Contact, or any top-level object. If `days` is a negative number, such as -7, get the stories between Today-7 and Today—past stories.
- **[Get Stories of Type](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_stories_of_type_665781.htm&release=264.0.0&type=5)**  
    Get a list of stories for a specified story object associated with a Contact, an Account, or any parent object.
- **[Get Story Quick Actions](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_story_quick_actions_665874.htm&release=264.0.0&type=5)**  
    The Get Story Quick Actions API gets a list of story parent object ID.
- **[Post Story Quick Actions](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_post_story_quick_actions_665940.htm&release=264.0.0&type=5)**  
    Create a story object for a parent object ID.