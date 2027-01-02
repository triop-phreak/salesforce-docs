---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f594ae34287763f2c41578245a29dd95322aa805808568deacb24e0dffc3ae96
title: Ideas Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/ideas/apex-classes-ideas.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-ideas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6608d3d3963d770b4381e1dd43ffd01bd158220573a80714ef1f0dd755d4aa24
products:
  - Salesforce Platform
---

# Ideas Class

Represents zone ideas.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Ideas is a zone of users who post, vote for, and comment on ideas. An Ideas zone provides an online, transparent way for you to attract, manage, and showcase innovation.

A set of _recent replies_ (returned by methods, see below) includes ideas that a user posted or commented on that already have comments posted by another user. The returned ideas are listed based on the time of the last comment made by another user, with the most recent ideas appearing first.

The _userID_ argument is a required argument that filters the results so only the ideas that the specified user has posted or commented on are returned.

The _communityID_ argument filters the results so only the ideas within the specified zone are returned. If this argument is the empty string, then all recent replies for the specified user are returned regardless of the zone.

For more information on ideas, see “Using Ideas” in the Salesforce online help.

## Example

The following example finds ideas in a specific zone that have similar titles as a new idea:


```apex
public with sharing class FindSimilarIdeasController {

   public static void test() {
      // Instantiate a new idea 
      Idea idea = new Idea ();

      // Specify a title for the new idea
      idea.Title = 'Increase Vacation Time for Employees';

      // Specify the communityID (INTERNAL_IDEAS) in which to find similar ideas. 
      Community community = [ SELECT Id FROM Community WHERE Name = 'INTERNAL_IDEAS' WITH USER_MODE];

      idea.CommunityId = community.Id;

      ID[] results = Ideas.findSimilar(idea);
   }
}

```

The following example uses a Visualforce page in conjunction with a _custom controller_, that is, a special Apex class. For more information on Visualforce, see the [Visualforce Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/).

This example creates an Apex method in the controller that returns unread recent replies. You can leverage this same example for the `getAllRecentReplies` and `getReadRecentReplies` methods. For this example to work, there must be ideas posted to the zone. In addition, at least one zone member must have posted a comment to another zone member's idea or comment.


```apex
// Create an Apex method to retrieve the recent replies marked as unread in all communities
public with sharing class IdeasController {

   public Idea[] getUnreadRecentReplies() {
       Idea[] recentReplies;
       if (recentReplies == null) {
           Id[] recentRepliesIds = Ideas.getUnreadRecentReplies(UserInfo.getUserId(), '');
           recentReplies = [SELECT Id, Title FROM Idea WHERE Id IN :recentRepliesIds WITH USER_MODE];
       }
       return recentReplies;                                                                      
  }

}


```

The following is the markup for a Visualforce page that uses the above custom controller to list unread recent replies.


```visualforce
<apex:page controller="IdeasController" showHeader="false">
    <apex:dataList value="{!unreadRecentReplies}" var="recentReplyIdea">
           <a href="/apex/viewIdea?id={!recentReplyIdea.Id}">
                 <apex:outputText value="{!recentReplyIdea.Title}" escape="true"/></a>
     </apex:dataList>             
</apex:page>


```

The following example uses a Visualforce page in conjunction with a custom controller to list ideas. Then, a second Visualforce page and custom controller is used to display a specific idea and mark it as read. For this example to work, there must be ideas posted to the zone.


```apex
// Create a controller to use on a VisualForce page to list ideas
public with sharing class IdeaListController {

    public final Idea[] ideas {get; private set;}

    public IdeaListController() {
        Integer i = 0;
        ideas = new Idea[10];
        for (Idea tmp : Database.query
('SELECT Id, Title FROM Idea WHERE Id != null AND parentIdeaId = null LIMIT 10', AccessLevel.USER_MODE)) {
            i++;
            ideas.add(tmp);
        }
    }
}


```

The following is the markup for a Visualforce page that uses the above custom controller to list ideas:


```visualforce
<apex:page controller="IdeaListController" tabStyle="Idea" showHeader="false">

        <apex:dataList value="{!ideas}" var="idea" id="ideaList">
            <a href="/apex/viewIdea?id={!idea.id}">
<apex:outputText value="{!idea.title}" escape="true"/></a>                       
        </apex:dataList>

</apex:page>

```

The following example also uses a Visualforce page and custom controller, this time, to display the idea that is selected on the above idea list page. In this example, the `markRead` method marks the selected idea and associated comments as read by the user that is currently logged in. Note that the `markRead` method is in the constructor so that the idea is marked read immediately when the user goes to a page that uses this controller. For this example to work, there must be ideas posted to the zone. In addition, at least one zone member must have posted a comment to another zone member's idea or comment.


```apex
// Create an Apex method in the controller that marks all comments as read for the 
// selected idea
public with sharing class ViewIdeaController {

   private final String id = System.currentPage().getParameters().get('id');

   public ViewIdeaController(ApexPages.StandardController controller) {
                Ideas.markRead(id);
   }

}

```

The following is the markup for a Visualforce page that uses the above custom controller to display the idea as read.


```visualforce
<apex:page standardController="Idea" extensions="ViewIdeaController" showHeader="false">
   
     <h2><apex:outputText value="{!idea.title}" /></h2>
     <apex:outputText value="{!idea.body}" />

</apex:page>

```

## Ideas Methods

The following are methods for `Ideas`. All methods are static.

-   **[findSimilar(idea)](#findsimilaridea)**  


    Returns a list of similar ideas based on the title of the specified idea.

-   **[getAllRecentReplies(userID, communityID)](#getallrecentrepliesuserid-communityid)**  


    Returns ideas that have recent replies for the specified user or zone. This includes all read and unread replies.

-   **[getReadRecentReplies(userID, communityID)](#getreadrecentrepliesuserid-communityid)**  


    Returns ideas that have recent replies marked as read.

-   **[getUnreadRecentReplies(userID, communityID)](#getunreadrecentrepliesuserid-communityid)**  


    Returns ideas that have recent replies marked as unread.

-   **[markRead(ideaID)](#markreadideaid)**  


    Marks all comments as read for the user that is currently logged in.


### findSimilar(idea)

Returns a list of similar ideas based on the title of the specified idea.

#### Signature

`public static ID[] findSimilar(Idea idea)`



#### Parameters

-   **_idea_**: Type: Idea

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

#### Usage

Each `findSimilar` call counts against the SOSL query limits. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

### getAllRecentReplies(userID, communityID)

Returns ideas that have recent replies for the specified user or zone. This includes all read and unread replies.

#### Signature

`public static ID[] getAllRecentReplies(String userID, String communityID)`



#### Parameters

-   **_userID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_communityID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

#### Usage

Each `getAllRecentReplies` call counts against the SOQL query limits. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

### getReadRecentReplies(userID, communityID)

Returns ideas that have recent replies marked as read.

#### Signature

`public static ID[] getReadRecentReplies(String userID, String communityID)`



#### Parameters

-   **_userID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_communityID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

#### Usage

Each `getReadRecentReplies` call counts against the SOQL query limits. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

### getUnreadRecentReplies(userID, communityID)

Returns ideas that have recent replies marked as unread.

#### Signature

`public static ID[] getUnreadRecentReplies(String userID, String communityID)`



#### Parameters

-   **_userID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_communityID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

#### Usage

Each `getUnreadRecentReplies` call counts against the SOQL query limits. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

### markRead(ideaID)

Marks all comments as read for the user that is currently logged in.

#### Signature

`public static Void markRead(String ideaID)`



#### Parameters

-   **_ideaID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

