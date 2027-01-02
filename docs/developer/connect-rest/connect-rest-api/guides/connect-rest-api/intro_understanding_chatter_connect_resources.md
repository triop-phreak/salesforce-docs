---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f64738a5515359c907b10ccad89c1d9e060a1d60f2195d8481534e88eb0ec174
title: HTTP Request Flow and a Response Body
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_understanding_chatter_connect_resources.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_understanding_chatter_connect_resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 330a847864dd4570cecf602bd7a77a3ffba84eddc823c4bd315660c27eb6799a
products:
  - Salesforce Platform
---

# HTTP Request Flow and a Response Body

Review the process flow for Connect REST API, including resource and response examples.

The general process flow for using Connect REST API is:

1.  Send an HTTP request to Salesforce.
2.  The system authenticates the user and client app.
3.  Request Connect REST API resources using an HTTP request.
4.  The system returns an HTTP return code. Additional information (such as a Connect REST API response body) is optionally included in the response.

Each resource in Connect REST API is a URI used with an HTTP method (such as GET, POST, DELETE, or HEAD). Each resource represents something in Salesforce, such as a user's news feed, or the comments on a post.

Many of the resources use either a specified user ID or the keyword `me` to indicate the current, context user. For example, to return the user-profile information for the current, context user, use this resource.

```
/chatter/users/me
```

You could also specify a particular user by user ID.

```
/chatter/users/005D0000001GLoh
```

When you successfully access a resource, a response body is returned in JSON or XML. By default, JSON is returned. Each response body can contain one or more response bodies. For example, the following is the JSON response body of the user resource. It includes other response bodies as well, such as address, motif, and phone numbers.

```
{
   "aboutMe": "I&#39;m excited to be part of the team focused on building out our apps business
 and showing our customers their future.",
   "additionalLabel" : null,
   "address": {
      "city": "Seattle",
      "country": "US",
      "state": "WA",
      "street": "2001 8th Ave",
      "zip": "98121"
      "formattedAdress": "2001 8th Ave\nSeattle, WA 98121\nUS"
   },
   "chatterActivity": {
      "commentCount": 0,
      "commentReceivedCount": 1,
      "likeReceivedCount": 0,
      "postCount": 2
   },
   "chatterInfluence" : {
     "percentile" : "0.6666666666666667",
     "rank" : 1
   },
   "communityNickname": "marRave",
   "companyName": "Seattle Apps",
   "displayName": "Marion Raven",
   "email": "mraven@seattleapps.com",
   "firstName": "Marion",
   "followersCount": 1,
   "followingCounts": {
      "people": 5,
      "records": 0,
      "total": 5
   },
   "groupCount": 3,
   "hasChatter": true,
   "id": "005D0000001Kl6xIAC",
   "isActive": true,
   "isInThisCommunity" : true,
   "lastName": "Raven",
   "managerId": null,
   "managerName": null,
   "motif": {
      "color" : "20aeb8",
      "largeIconUrl": "/img/icon/profile64.png",
      "mediumIconUrl": "/img/icon/profile32.png",
      "smallIconUrl": "/img/icon/profile16.png"
   },
   "mySubscription": null,
   "name": "Marion Raven",
   "phoneNumbers": [{
      "label": "Work",
      "phoneNumber": "(206) 999-2846",
      "phoneType": "Work"
   }],
   "photo": {
      "fullEmailPhotoUrl": "https://{instanceName}/ncsphoto/SqRfG_-PUTY6KtfOp_f0cGW2pGjfqoWUUgTENHjVyS1i9x6Z16L8wXEGigpcWjAd",
      "largePhotoUrl": "https://{instanceName}/profilephoto/729D00000000BDV/F",
      "photoVersionId": "729D00000000BDV",
      "smallPhotoUrl": "https://{instanceName}/profilephoto/729D00000000BDV/T",
      "standardEmailPhotoUrl": "https://{instanceName}/ncsphoto/SqRfG_-PUTY6KtfOp_f0cGW2pGjfqoWUUgTENHjVyS1q43x_rW2ciXBHst0Eh3Y6",
      "url":  "/services/data/v69.0/chatter/users/005D0000001LL8OIAW/photo"
   },
   "reputation" : null,
   "thanksReceived" : null,
   "title": null,
   "type": "User",
   "url": "/services/data/v69.0/chatter/users/005D0000001Kl6xIAC",
   "userType": "Internal";
   "username": "mraven@seattleapps.com"
}
```

**note:** Salesforce runs on multiple server instances. The examples in this guide use `{instanceName}` to indicate the instance.

Some of the items in a response body have a fully qualified URL, however, most of the returned URLs are relative. If the URL is relative, prepend it with the instance given to the client app when the item is authenticated.
