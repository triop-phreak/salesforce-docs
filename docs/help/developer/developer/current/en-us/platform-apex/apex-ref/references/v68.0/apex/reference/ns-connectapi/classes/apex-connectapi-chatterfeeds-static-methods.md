---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 069ecba31dc5b89de6e523f20a6f96ff5a7322d476fb0f1e8376209073f6ce0d
title: ChatterFeeds Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterfeeds-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64f54a5f8ab5811e088ff9960e5a8fac3989e9c6987e53c3e541169cf4326e05
products:
  - Salesforce Platform
---

# ChatterFeeds Class

Get, post, and delete feed elements, likes, comments, and bookmarks. You can also search feed elements, share feed elements, and vote on polls.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

The Chatter feed is a container of feed elements. The abstract class `ConnectApi.FeedElement` is a parent class to the `ConnectApi.FeedItem` class, representing feed posts, and the `ConnectApi.GenericFeedElement` class, representing bundles and recommendations in the feed. For detailed information, see [Working with Feeds and Feed Elements](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-feeds-feed-elements.html).

**important:** Feed item methods aren’t available in version 32.0. In version 32.0 and later, use feed element methods.

Message segments in a feed item are typed as `ConnectApi.MessageSegment`. Feed item capabilities are typed as `ConnectApi.FeedItemCapability`. Record fields are typed as `ConnectApi.AbstractRecordField`. These classes are all abstract and have several concrete subclasses. At runtime you can use `instanceof` to check the concrete types of these objects and then safely proceed with the corresponding downcast. When you downcast, you must have a default case that handles unknown subclasses.

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

## ChatterFeeds Methods

These methods are for `ChatterFeeds`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[createStream(communityId, streamInput)](#createstreamcommunityid-streaminput)**  


    Create a Chatter feed stream.

-   **[deleteComment(communityId, commentId)](#deletecommentcommunityid-commentid)**  


    Delete a comment.

-   **[deleteFeedElement(communityId, feedElementId)](#deletefeedelementcommunityid-feedelementid)**  


    Delete a feed element.

-   **[deleteLike(communityId, likeId)](#deletelikecommunityid-likeid)**  


    Delete a like on a comment or post.

-   **[deleteStream(communityId, streamId)](#deletestreamcommunityid-streamid)**  


    Delete a Chatter feed stream.

-   **[getComment(communityId, commentId)](#getcommentcommunityid-commentid)**  


    Get a comment.

-   **[getCommentBatch(communityId, commentIds)](#getcommentbatchcommunityid-commentids)**  


    Get a list of comments.

-   **[getCommentInContext(communityId, commentId, pageSize)](#getcommentincontextcommunityid-commentid-pagesize)**  


    Get a threaded comment in the context of its parent comments and post.

-   **[getCommentsForFeedElement(communityId, feedElementId)](#getcommentsforfeedelementcommunityid-feedelementid)**  


    Get comments for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, threadedCommentsCollapsed)](#getcommentsforfeedelementcommunityid-feedelementid-threadedcommentscollapsed)**  


    Get comments in a threaded style for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize)](#getcommentsforfeedelementcommunityid-feedelementid-pageparam-pagesize)**  


    Get a page of comments for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize, threadedCommentsCollapsed)](#getcommentsforfeedelementcommunityid-feedelementid-pageparam-pagesize-threadedcommentscollapsed)**  


    Get a page of comments in a threaded style for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, threadedCommentsCollapsed, sortParam)](#getcommentsforfeedelementcommunityid-feedelementid-threadedcommentscollapsed-sortparam)**  


    Get sorted comments in a threaded style for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize, threadedCommentsCollapsed, sortParam)](#getcommentsforfeedelementcommunityid-feedelementid-pageparam-pagesize-threadedcommentscollapsed-sortparam)**  


    Get a page of sorted comments in a threaded style for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, sortParam)](#getcommentsforfeedelementcommunityid-feedelementid-sortparam)**  


    Get sorted comments for a feed element.

-   **[getCommentsForFeedElement(communityId, feedElementId, sortParam, threadedCommentsCollapsed)](#getcommentsforfeedelementcommunityid-feedelementid-sortparam-threadedcommentscollapsed)**  


    Get sorted comments in a threaded style for a feed element.

-   **[getExtensions(communityId, pageParam, pageSize)](#getextensionscommunityid-pageparam-pagesize)**  


    Get extensions.

-   **[getFeed(communityId, feedType)](#getfeedcommunityid-feedtype)**  


    Get a feed.

-   **[getFeed(communityId, feedType, sortParam)](#getfeedcommunityid-feedtype-sortparam)**  


    Get a sorted feed.

-   **[getFeed(communityId, feedType, subjectId)](#getfeedcommunityid-feedtype-subjectid)**  


    Get a feed for a record or user.

-   **[getFeed(communityId, feedType, subjectId, sortParam)](#getfeedcommunityid-feedtype-subjectid-sortparam)**  


    Get a sorted feed for a record or user.

-   **[getFeedDirectory(String)](#getfeeddirectorystring)**  


    Get a list of all feeds available to the context user.

-   **[getFeedElement(communityId, feedElementId)](#getfeedelementcommunityid-feedelementid)**  


    Get a feed element.

-   **[getFeedElement(communityId, feedElementId, commentSort)](#getfeedelementcommunityid-feedelementid-commentsort)**  


    Get a feed element with sorted comments.

-   **[getFeedElement(communityId, feedElementId, threadedCommentsCollapsed)](#getfeedelementcommunityid-feedelementid-threadedcommentscollapsed)**  


    Get a feed element and its comments in a threaded style.

-   **[getFeedElement(communityId, feedElementId, threadedCommentsCollapsed, commentSort)](#getfeedelementcommunityid-feedelementid-threadedcommentscollapsed-commentsort)**  


    Get a feed element and its sorted comments in a threaded style.

-   **[getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle)](#getfeedelementcommunityid-feedelementid-recentcommentcount-elementsperbundle)**  


    Get a feed element with the specified number of elements per bundle including no more than the specified number of comments per feed element.

-   **[getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, threadedCommentsCollapsed)](#getfeedelementcommunityid-feedelementid-recentcommentcount-elementsperbundle-threadedcommentscollapsed)**  


    Get a feed element with its comments in a threaded style with the specified number of elements per bundle and comments per feed element.

-   **[getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, threadedCommentsCollapsed, commentSort)](#getfeedelementcommunityid-feedelementid-recentcommentcount-elementsperbundle-threadedcommentscollapsed-commentsort)**  


    Get a feed element with its sorted comments in a threaded style with the specified number of elements per bundle and comments per feed element.

-   **[getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, commentSort)](#getfeedelementcommunityid-feedelementid-recentcommentcount-elementsperbundle-commentsort)**  


    Get a feed element with the specified number of elements per bundle including no more than the specified number of sorted comments per feed element.

-   **[getFeedElementBatch(communityId, feedElementIds)](#getfeedelementbatchcommunityid-feedelementids)**  


    Get a list of feed elements.

-   **[getFeedElementPoll(communityId, feedElementId)](#getfeedelementpollcommunityid-feedelementid)**  


    Get the poll associated with a feed element.

-   **[getFeedElementsFromBundle(communityId, feedElementId)](#getfeedelementsfrombundlecommunityid-feedelementid)**  


    Get feed elements from a bundle.

-   **[getFeedElementsFromBundle(communityId, feedElementId, pageParam, pageSize, elementsPerBundle, recentCommentCount)](#getfeedelementsfrombundlecommunityid-feedelementid-pageparam-pagesize-elementsperbundle-recentcommentcount)**  


    Get a page of feed elements from a bundle. Specify the number of elements per bundle and include no more than the specified number of comments per feed element.

-   **[getFeedElementsFromFeed(communityId, feedType)](#getfeedelementsfromfeedcommunityid-feedtype)**  


    Get feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds.

-   **[getFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds.

-   **[getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter)](#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter)**  


    Get a page of sorted and filtered feed elements from the `Home` feed. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)](#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed)**  


    Get a page of filtered and sorted feed elements with comments in a threaded style from the `Home` feed. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid)**  


    Get feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview` for a user or record.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`. Each feed element includes no more than the specified number of comments.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly)**  


    Get a page of sorted feed elements from a record feed. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter)**  


    Get a page of sorted and filtered feed elements from the `UserProfile` feed.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed)**  


    Get a page of feed elements with comments in a threaded style from the `UserProfile` feed.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-customfilter)**  


    Get a page of sorted and filtered feed elements from the case feed.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly)**  


    Get a page of sorted feed elements from a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter)**  


    Get a page of sorted and filtered feed elements from a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-threadedcommentscollapsed)**  


    Get a page of sorted and filtered feed elements with comments in a threaded style for a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter)**  


    Get a page of sorted and filtered feed elements from a case feed.

-   **[getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-threadedcommentscollapsed)**  


    Get a page of filtered and sorted feed elements with comments in a threaded style from a case feed.

-   **[getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix)**  


    Get feed elements from a feed filtered by a key prefix for a user.

-   **[getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from a feed filtered by a key prefix for a user.

-   **[getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements from a feed filtered by a key prefix for a user. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince)](#getfeedelementsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed elements from a feed filtered by a key prefix for a user. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

-   **[getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed elements from the `Company`, `DirectMessageModeration`, `Home`, and `Moderation` feeds. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter)](#getfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-filter)**  


    Get a page of filtered feed elements from the `Home` feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed elements from the `Files`, `Groups`, `News`, `People`, and `Record` feeds. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly)**  


    Get a page of feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-filter)**  


    Get a page of filtered feed elements from a `UserProfile` feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-customfilter)**  


    Get a page of filtered feed elements from a case feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly)**  


    Get a page of feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify the maximum number of feed elements in a bundle and whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-filter)**  


    Get a page of filtered feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify the maximum number of feed elements in a bundle and whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-customfilter)**  


    Get a page of filtered feed elements from a case feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

-   **[getFeedWithFeedElements(communityId, feedType, pageSize)](#getfeedwithfeedelementscommunityid-feedtype-pagesize)**  


    Get information about a feed and a page of feed elements from the feed.

-   **[getFeedWithFeedElements(communityId, feedType, pageSize, recentCommentCount)](#getfeedwithfeedelementscommunityid-feedtype-pagesize-recentcommentcount)**  


    Get a page of information about the feed and the feed elements with the specified number of comments per feed element from the feed.

-   **[getFilterFeed(communityId, subjectId, keyPrefix)](#getfilterfeedcommunityid-subjectid-keyprefix)**  


    Get a feed filtered by a key prefix for a user.

-   **[getFilterFeed(communityId, subjectId, keyPrefix, sortParam)](#getfilterfeedcommunityid-subjectid-keyprefix-sortparam)**  


    Get a sorted feed filtered by a key prefix for a user.

-   **[getFilterFeedDirectory(communityId, subjectId)](#getfilterfeeddirectorycommunityid-subjectid)**  


    Get a feed directory of filter feeds available to the context user.

-   **[getLike(communityId, likeId)](#getlikecommunityid-likeid)**  


    Get a like on a post or comment.

-   **[getLikesForComment(communityId, commentId)](#getlikesforcommentcommunityid-commentid)**  


    Get likes for a comment.

-   **[getLikesForComment(communityId, commentId, pageParam, pageSize)](#getlikesforcommentcommunityid-commentid-pageparam-pagesize)**  


    Get a page of likes for a comment.

-   **[getLikesForFeedElement(communityId, feedElementId)](#getlikesforfeedelementcommunityid-feedelementid)**  


    Get likes for a feed element.

-   **[getLikesForFeedElement(communityId, feedElementId, pageParam, pageSize)](#getlikesforfeedelementcommunityid-feedelementid-pageparam-pagesize)**  


    Get a page of likes for a feed element.

-   **[getLinkMetadata(communityId, urls)](#getlinkmetadatacommunityid-urls)**  


    Get link metadata for URLs.

-   **[getPinnedFeedElementsFromFeed(communityId, feedType, subjectId)](#getpinnedfeedelementsfromfeedcommunityid-feedtype-subjectid)**  


    Get pinned feed elements from a group or topic feed.

-   **[getReadByForFeedElement(communityId, feedElementId)](#getreadbyforfeedelementcommunityid-feedelementid)**  


    Get information about who read a feed element and when.

-   **[getReadByForFeedElement(communityId, feedElementId, pageParam, pageSize)](#getreadbyforfeedelementcommunityid-feedelementid-pageparam-pagesize)**  


    Get a page of information about who read a feed element and when.

-   **[getRelatedPosts(communityId, feedElementId, filter, maxResults)](#getrelatedpostscommunityid-feedelementid-filter-maxresults)**  


    Get posts related to the context feed element.

-   **[getStream(communityId, streamId)](#getstreamcommunityid-streamid)**  


    Get information about a Chatter feed stream.

-   **[getStream(communityId, streamId, globalScope)](#getstreamcommunityid-streamid-globalscope)**  


    Get information about a Chatter feed stream, regardless of Experience Cloud site.

-   **[getStreams(communityId)](#getstreamscommunityid)**  


    Get the Chatter feed streams for the context user.

-   **[getStreams(communityId, sortParam)](#getstreamscommunityid-sortparam)**  


    Get and sort the Chatter feed streams for the context user.

-   **[getStreams(communityId, pageParam, pageSize)](#getstreamscommunityid-pageparam-pagesize)**  


    Get a page of Chatter feed streams for the context user.

-   **[getStreams(communityId, pageParam, pageSize, sortParam)](#getstreamscommunityid-pageparam-pagesize-sortparam)**  


    Get a sorted page of Chatter feed streams for the context user.

-   **[getStreams(communityId, pageParam, pageSize, sortParam, globalScope)](#getstreamscommunityid-pageparam-pagesize-sortparam-globalscope)**  


    Get a sorted page of Chatter feed streams from all Enterprise Cloud sites for the context user.

-   **[getSupportedEmojis()](#getsupportedemojis)**  


    Get supported emojis for the org.

-   **[getThreadsForFeedComment(communityId, commentId)](#getthreadsforfeedcommentcommunityid-commentid)**  


    Get threaded comments for a comment.

-   **[getThreadsForFeedComment(communityId, commentId, pageParam, pageSize)](#getthreadsforfeedcommentcommunityid-commentid-pageparam-pagesize)**  


    Get a page of threaded comments for a comment.

-   **[getThreadsForFeedComment(communityId, commentId, threadedCommentsCollapsed)](#getthreadsforfeedcommentcommunityid-commentid-threadedcommentscollapsed)**  


    Access the comments capability for a comment.

-   **[getTopUnansweredQuestions(communityId) (Pilot)](#gettopunansweredquestionscommunityid-pilot)**  


    Get top unanswered questions for the context user in aExperience Cloud site.

-   **[getTopUnansweredQuestions(communityId, filter) (Pilot)](#gettopunansweredquestionscommunityid-filter-pilot)**  


    Get filtered top unanswered questions for the context user in an Experience Cloud site.

-   **[getTopUnansweredQuestions(communityId, pageSize) (Pilot)](#gettopunansweredquestionscommunityid-pagesize-pilot)**  


    Get a page of top unanswered questions for the context user in an Experience Cloud site.

-   **[getTopUnansweredQuestions(communityId, filter, pageSize) (Pilot)](#gettopunansweredquestionscommunityid-filter-pagesize-pilot)**  


    Get a page of filtered top unanswered questions for the context user in an Experience Cloud site.

-   **[getVotesForComment(communityId, commentId, vote)](#getvotesforcommentcommunityid-commentid-vote)**  


    Get the first page of users who upvoted or downvoted a comment.

-   **[getVotesForComment(communityId, commentId, vote, pageParam, pageSize)](#getvotesforcommentcommunityid-commentid-vote-pageparam-pagesize)**  


    Get a page of users who upvoted or downvoted a comment.

-   **[getVotesForFeedElement(communityId, feedElementId, vote)](#getvotesforfeedelementcommunityid-feedelementid-vote)**  


    Get the first page of users who upvoted or downvoted a feed element.

-   **[getVotesForFeedElement(communityId, feedElementId, vote, pageParam, pageSize)](#getvotesforfeedelementcommunityid-feedelementid-vote-pageparam-pagesize)**  


    Get a page of users who upvoted or downvoted a feed element.

-   **[isCommentEditableByMe(communityId, commentId)](#iscommenteditablebymecommunityid-commentid)**  


    Discover whether the context user can edit a comment.

-   **[isFeedElementEditableByMe(communityId, feedElementId)](#isfeedelementeditablebymecommunityid-feedelementid)**  


    Discover whether the context user can edit a feed element.

-   **[isModified(communityId, feedType, subjectId, since)](#ismodifiedcommunityid-feedtype-subjectid-since)**  


    Discover whether a news feed has been updated or changed. Use this method to poll a news feed for updates.

-   **[likeComment(communityId, commentId)](#likecommentcommunityid-commentid)**  


    Like a comment for the context user.

-   **[likeFeedElement(communityId, feedElementId)](#likefeedelementcommunityid-feedelementid)**  


    Like a feed element.

-   **[postCommentToFeedElement(communityId, feedElementId, text)](#postcommenttofeedelementcommunityid-feedelementid-text)**  


    Post a plain-text comment to a feed element.

-   **[postCommentToFeedElement(communityId, feedElementId, comment, feedElementFileUpload)](#postcommenttofeedelementcommunityid-feedelementid-comment-feedelementfileupload)**  


    Post a rich-text comment to a feed element. Use this method to include mentions and to attach a file.

-   **[postFeedElement(communityId, subjectId, feedElementType, text)](#postfeedelementcommunityid-subjectid-feedelementtype-text)**  


    Post a plain-text feed element.

-   **[postFeedElement(communityId, feedElement)](#postfeedelementcommunityid-feedelement)**  


    Post a rich-text feed element. Include mentions and hashtag topics, attach already uploaded files to a feed element, and associate action link groups with a feed element. You can also use this method to share a feed element and add a comment.

-   **[postFeedElementBatch(communityId, feedElements)](#postfeedelementbatchcommunityid-feedelements)**  


    Post a list of feed elements.

-   **[publishDraftFeedElement(communityId, feedElementId, feedElement)](#publishdraftfeedelementcommunityid-feedelementid-feedelement)**  


    Publish a draft feed element.

-   **[searchFeedElements(communityId, q)](#searchfeedelementscommunityid-q)**  


    Get the first page of feed elements that match the search criteria.

-   **[searchFeedElements(communityId, q, sortParam)](#searchfeedelementscommunityid-q-sortparam)**  


    Get the first page of sorted feed elements that match the search criteria.

-   **[searchFeedElements(communityId, q, threadedCommentsCollapsed)](#searchfeedelementscommunityid-q-threadedcommentscollapsed)**  


    Get the feed elements and comments that match the search criteria.

-   **[searchFeedElements(communityId, q, pageParam, pageSize)](#searchfeedelementscommunityid-q-pageparam-pagesize)**  


    Get a page of feed elements that match the search criteria.

-   **[searchFeedElements(communityId, q, pageParam, pageSize, sortParam)](#searchfeedelementscommunityid-q-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements that match the search criteria.

-   **[searchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed)](#searchfeedelementscommunityid-q-pageparam-pagesize-threadedcommentscollapsed)**  


    Get a page of feed elements with comments in a threaded style that match the search criteria.

-   **[searchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)](#searchfeedelementscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements that match the search criteria. Each feed element includes no more than the specified number of comments.

-   **[searchFeedElementsInFeed(communityId, feedType, q)](#searchfeedelementsinfeedcommunityid-feedtype-q)**  


    Get the feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria.

-   **[searchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria.

-   **[searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria. Each feed element includes no more than the specified number of comments.

-   **[searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)](#searchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter)**  


    Get a page of sorted and filtered feed elements from the `Home` feed that match the search criteria. Each feed element includes no more than the specified number of comments.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-q)**  


    Search up to 5,000 of the most recent feed elements in a feed for a subject ID that match the search string. Feed elements are returned in order of most recent activity.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from a feed for a record or user that match the search criteria.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from a feed that match the search criteria. Each feed element includes no more than the specified number of comments.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter)**  


    Get a page of sorted and filtered feed elements from a `UserProfile` feed that match the search criteria.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-customfilter)**  


    Get a page of sorted and filtered feed elements from a case feed that match the search criteria.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly)**  


    Get a page of sorted feed elements from a feed for a record or user that match the search criteria. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-filter)**  


    Get a page of sorted and filtered feed elements from a feed for a record or user that match the search criteria. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

-   **[searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-customfilter)**  


    Get a page of sorted and filtered feed elements from a case feed that match the search criteria.

-   **[searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-q)**  


    Get the feed elements from a feed filtered by a key prefix that match the search criteria.

-   **[searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from a feed filtered by a key prefix that match the search criteria.

-   **[searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed elements from a feed filtered by a key prefix that match the search criteria. Each feed element includes no more than the specified number of comments.

-   **[searchStreams(communityId, q)](#searchstreamscommunityid-q)**  


    Search the Chatter feed streams for the context user.

-   **[searchStreams(communityId, q, sortParam)](#searchstreamscommunityid-q-sortparam)**  


    Search and sort the Chatter feed streams for the context user.

-   **[searchStreams(communityId, q, pageParam, pageSize)](#searchstreamscommunityid-q-pageparam-pagesize)**  


    Search the Chatter feed streams for the context user and return a page of results.

-   **[searchStreams(communityId, q, pageParam, pageSize, sortParam)](#searchstreamscommunityid-q-pageparam-pagesize-sortparam)**  


    Search the Chatter feed streams for the context user and return a sorted page of results.

-   **[searchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope)](#searchstreamscommunityid-q-pageparam-pagesize-sortparam-globalscope)**  


    Search the Chatter feed streams from all Experience Cloud sites for the context user and return a sorted page of results.

-   **[setCommentIsVerified(communityId, commentId, isVerified)](#setcommentisverifiedcommunityid-commentid-isverified)**  


    Mark a comment as verified or unverified.

-   **[setCommentIsVerifiedByAnonymized(communityId, commentId, isVerified, isVerifiedByAnonymized)](#setcommentisverifiedbyanonymizedcommunityid-commentid-isverified-isverifiedbyanonymized)**  


    Mark a comment as verified by an anonymous user.

-   **[setCommentVote(communityId, commentId, upDownVote)](#setcommentvotecommunityid-commentid-updownvote)**  


    Upvote or downvote a comment.

-   **[setFeedCommentStatus(communityId, commentId, status)](#setfeedcommentstatuscommunityid-commentid-status)**  


    Set the status of a comment.

-   **[setFeedElementIsClosed(communityId, feedElementId, isClosed)](#setfeedelementisclosedcommunityid-feedelementid-isclosed)**  


    Set a feed element to closed.

-   **[setFeedElementVote(communityId, feedElementId, upDownVote)](#setfeedelementvotecommunityid-feedelementid-updownvote)**  


    Upvote or downvote a feed element.

-   **[setFeedEntityStatus(communityId, feedElementId, status)](#setfeedentitystatuscommunityid-feedelementid-status)**  


    Set the status of a feed post.

-   **[setIsMutedByMe(communityId, feedElementId, isMutedByMe)](#setismutedbymecommunityid-feedelementid-ismutedbyme)**  


    Mute or unmute a feed element.

-   **[setIsReadByMe(communityId, feedElementId, readBy)](#setisreadbymecommunityid-feedelementid-readby)**  


    Mark a feed element as read for the context user using an input class.

-   **[setIsReadByMe(communityId, feedElementId, isReadByMe)](#setisreadbymecommunityid-feedelementid-isreadbyme)**  


    Mark a feed element as read for the context user.

-   **[updateComment(communityId, commentId, comment)](#updatecommentcommunityid-commentid-comment)**  


    Edit a comment.

-   **[updateDirectMessage(communityId, feedElementId, directMessage)](#updatedirectmessagecommunityid-feedelementid-directmessage)**  


    Update the members of a direct message.

-   **[updateFeedElement(communityId, feedElementId, feedElement)](#updatefeedelementcommunityid-feedelementid-feedelement)**  


    Edit a feed element.

-   **[updateFeedElementBookmarks(communityId, feedElementId, bookmarks)](#updatefeedelementbookmarkscommunityid-feedelementid-bookmarks)**  


    Bookmark a feed element or remove a bookmark from a feed element using an input class.

-   **[updateFeedElementBookmarks(communityId, feedElementId, isBookmarkedByCurrentUser)](#updatefeedelementbookmarkscommunityid-feedelementid-isbookmarkedbycurrentuser)**  


    Bookmark a feed element or remove a bookmark from a feed element.

-   **[updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, readBy)](#updatefeedelementreadbycapabilitybatchcommunityid-feedelementids-readby)**  


    Mark multiple feed elements as read by the context user at the same time using an input class.

-   **[updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, isReadByMe)](#updatefeedelementreadbycapabilitybatchcommunityid-feedelementids-isreadbyme)**  


    Mark multiple feed elements as read by the context user at the same time.

-   **[updateLikeForComment(communityId, commentId, isLikedByCurrentUser)](#updatelikeforcommentcommunityid-commentid-islikedbycurrentuser)**  


    Like or unlike a comment.

-   **[updateLikeForFeedElement(communityId, feedElementId, isLikedByCurrentUser)](#updatelikeforfeedelementcommunityid-feedelementid-islikedbycurrentuser)**  


    Like or unlike a feed element.

-   **[updatePinnedFeedElements(communityId, feedType, subjectId, pin)](#updatepinnedfeedelementscommunityid-feedtype-subjectid-pin)**  


    Pin or unpin feed elements to a group or topic feed.

-   **[updateStream(communityId, streamId, streamInput)](#updatestreamcommunityid-streamid-streaminput)**  


    Update a Chatter feed stream.

-   **[voteOnFeedElementPoll(communityId, feedElementId, myChoiceId)](#voteonfeedelementpollcommunityid-feedelementid-mychoiceid)**  


    Vote on a poll or change your vote on a poll.


### `createStream(communityId, streamInput)`

Create a Chatter feed stream.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStream createStream(String communityId, ConnectApi.ChatterStreamInput streamInput)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _streamInput_

    - : Type: [`ConnectApi.ChatterStreamInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-stream.md#connectapichatterstreaminput)

      A `ConnectApi.ChatterStreamInput` body.

#### Return Value

Type: [`ConnectApi.ChatterStream`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream.md#connectapichatterstream)

### `deleteComment(communityId, commentId)`

Delete a comment.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: Void

### `deleteFeedElement(communityId, feedElementId)`

Delete a feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static deleteFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: Void

### `deleteLike(communityId, likeId)`

Delete a like on a comment or post.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteLike(String communityId, String likeId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _likeId_

    - : Type: String

      ID for a like.

#### Return Value

Type: Void

### `deleteStream(communityId, streamId)`

Delete a Chatter feed stream.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteStream(String communityId, String streamId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _streamId_

    - : Type: String

      ID of the Chatter feed stream.

#### Return Value

Type: Void

### `getComment(communityId, commentId)`

Get a comment.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment getComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: [`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md)

### `getCommentBatch(communityId, commentIds)`

Get a list of comments.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getCommentBatch(String communityId, List<String> commentIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 100 comment IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md#connectapicomment) object and errors for comments that didn’t load.

### `getCommentInContext(communityId, commentId, pageSize)`

Get a threaded comment in the context of its parent comments and post.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getCommentInContext(String communityId, String commentId, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 25.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md#connectapifeedelement)

If the comment doesn’t support the `comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId)`

Get comments for a feed element.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, threadedCommentsCollapsed)`

Get comments in a threaded style for a feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedElement(String communityId, String feedElementId, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize)`

Get a page of comments for a feed element.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedElement(String communityId, String feedElementId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of comments per page. Valid values are from 1 through 100. If you pass `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize, threadedCommentsCollapsed)`

Get a page of comments in a threaded style for a feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedElement(String communityId, String feedElementId, String pageParam, Integer pageSize, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of comments per page. Valid values are from 1 through 100. If you pass `null`, the default size is 25.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, threadedCommentsCollapsed, sortParam)`

Get sorted comments in a threaded style for a feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentsCapability getCommentsForFeedElement(String communityId, String feedElementId, Boolean threadedCommentsCollapsed, ConnectApi.FeedCommentSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_sortParam_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments. Values are:

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize, threadedCommentsCollapsed, sortParam)`

Get a page of sorted comments in a threaded style for a feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedElement(String communityId, String feedElementId, String pageParam, Integer pageSize, Boolean threadedCommentsCollapsed, ConnectApi.FeedCommentSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of comments per page. Valid values are from 1 through 100. If you pass `null`, the default size is 25.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_sortParam_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments. Values are:

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, sortParam)`

Get sorted comments for a feed element.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentsCapability getCommentsForFeedElement(String communityId, String feedElementId, ConnectApi.FeedCommentSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_sortParam_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments. Values are:

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.CommentsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comments-capability.md#connectapicommentscapability)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getCommentsForFeedElement(communityId, feedElementId, sortParam, threadedCommentsCollapsed)`

Get sorted comments in a threaded style for a feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentsCapability getCommentsForFeedElement(String communityId, String feedElementId, ConnectApi.FeedCommentSortOrder sortParam, Boolean threadedCommentsCollapsed)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_sortParam_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments. Values are:

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.CommentsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comments-capability.md#connectapicommentscapability)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getExtensions(communityId, pageParam, pageSize)`

Get extensions.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ExtensionDefinitions getExtensions(String communityId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. The default size is 15.

#### Return Value

Type: [`ConnectApi.ExtensionDefinitions`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-extension-definition-collection.md#connectapiextensiondefinitions)

### `getFeed(communityId, feedType)`

Get a feed.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeed(String communityId, ConnectApi.FeedType feedType)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFeed(communityId, feedType, sortParam)`

Get a sorted feed.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeed(String communityId, ConnectApi.FeedType feedType, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

If _feedType_ is `DirectMessages`, _sortParam_ must be `LastModifiedDateDesc`.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFeed(communityId, feedType, subjectId)`

Get a feed for a record or user.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeed(String communityId, ConnectApi.FeedType feedType, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFeed(communityId, feedType, subjectId, sortParam)`

Get a sorted feed for a record or user.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFeedDirectory(String)`

Get a list of all feeds available to the context user.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedDirectory getFeedDirectory(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.FeedDirectory`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-directory.md)

### `getFeedElement(communityId, feedElementId)`

Get a feed element.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, commentSort)`

Get a feed element with sorted comments.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, ConnectApi.FeedCommentSortOrder commentSort)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_commentSort_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments.

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

The default value is `CreatedDateLatestAsc`.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, threadedCommentsCollapsed)`

Get a feed element and its comments in a threaded style.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, threadedCommentsCollapsed, commentSort)`

Get a feed element and its sorted comments in a threaded style.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Boolean threadedCommentsCollapsed, ConnectApi.FeedCommentSortOrder commentSort)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_commentSort_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments.

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle)`

Get a feed element with the specified number of elements per bundle including no more than the specified number of comments per feed element.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Integer recentCommentCount, Integer elementsPerBundle)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _recentCommentCount_

    - : Type: Integer

      Maximum number of comments to return with each feed element. The default value is 3.

- _elementsPerBundle_

    - : Type: Integer

      Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, threadedCommentsCollapsed)`

Get a feed element with its comments in a threaded style with the specified number of elements per bundle and comments per feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Integer recentCommentCount, Integer elementsPerBundle, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _recentCommentCount_

    - : Type: Integer

      Maximum number of comments to return with each feed element. The default value is 3.

- _elementsPerBundle_

    - : Type: Integer

      Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, threadedCommentsCollapsed, commentSort)`

Get a feed element with its sorted comments in a threaded style with the specified number of elements per bundle and comments per feed element.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Integer recentCommentCount, Integer elementsPerBundle, Boolean threadedCommentsCollapsed, ConnectApi.FeedCommentSortOrder commentSort)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_commentSort_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments.

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElement(communityId, feedElementId, recentCommentCount, elementsPerBundle, commentSort)`

Get a feed element with the specified number of elements per bundle including no more than the specified number of sorted comments per feed element.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement getFeedElement(String communityId, String feedElementId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedCommentSortOrder commentSort)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_commentSort_**

Type: [`ConnectApi.FeedCommentSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedcommentsortorder)

Order of comments.

-   `CreatedDateLatestAsc`—Sorts by most recently created comments in ascending order.
-   `CreatedDateOldestAsc`—Sorts by oldest comments in ascending order.
-   `Relevance`—Sorts by most relevant content.

The default value is `CreatedDateLatestAsc`.

Sorting in descending order isn’t supported.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

### `getFeedElementBatch(communityId, feedElementIds)`

Get a list of feed elements.

#### API Version

31.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getFeedElementBatch(String communityId, List<String> feedElementIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 500 feed element IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.FeedElement` object and errors for feed elements that didn’t load.

### `getFeedElementPoll(communityId, feedElementId)`

Get the poll associated with a feed element.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.PollCapability getFeedElementPoll(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.PollCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-poll-capability.md#connectapipollcapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

**note:** Triggers on FeedItem objects run before their attachment and capabilities information is saved, which means that `ConnectApi.FeedItem.attachment` information and `ConnectApi.FeedElement.capabilities` information may not be available in the trigger.

### `getFeedElementsFromBundle(communityId, feedElementId)`

Get feed elements from a bundle.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromBundle(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

### `getFeedElementsFromBundle(communityId, feedElementId, pageParam, pageSize, elementsPerBundle, recentCommentCount)`

Get a page of feed elements from a bundle. Specify the number of elements per bundle and include no more than the specified number of comments per feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromBundle(String communityId, String feedElementId, String pageParam, Integer pageSize, Integer elementsPerBundle, Integer recentCommentCount)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _elementsPerBundle_

    - : Type: Integer

      Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

- _recentCommentCount_

    - : Type: Integer

      Maximum number of comments to return with each feed element. The default value is 3.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

### `getFeedElementsFromFeed(communityId, feedType)`

Get feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

If _feedType_ is `DirectMessages`, _sortParam_ must be `LastModifiedDateDesc`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds. Each feed element contains no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

If _feedType_ is `DirectMessages`, _sortParam_ must be `LastModifiedDateDesc`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter)`

Get a page of sorted and filtered feed elements from the `Home` feed. Each feed element contains no more than the specified number of comments.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

When the _sortParam_ is `MostViewed`, you must pass in `null` for the _pageParam_.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

When the _sortParam_ is `MostViewed`, the _pageSize_ must be a value from 1 to 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)`

Get a page of filtered and sorted feed elements with comments in a threaded style from the `Home` feed. Each feed element contains no more than the specified number of comments.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

When the _sortParam_ is `MostViewed`, you must pass in `null` for the _pageParam_.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

When the _sortParam_ is `MostViewed`, the _pageSize_ must be a value from 1 to 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId)`

Get feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview` for a user or record.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example for Getting the Context User’s News Feed


```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.News, 'me');

```

#### Example for Getting Another User’s Profile Feed


```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.UserProfile, '005R0000000HwMA');

```

#### Example for Getting Another User’s Record Feed


```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.Record, '005R0000000HwMA');

```

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

The number of feed elements per page.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from any feed other than `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`. Each feed element includes no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)`

Get a page of sorted feed elements from a record feed. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter)`

Get a page of sorted and filtered feed elements from the `UserProfile` feed.

#### API Version

35.0

#### Available to Guest Users

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped` or `ConnectApi.FeedFilter.AuthoredBy`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets only community-specific feed elements.


```apex
ConnectApi.FeedElementPage fep = ConnectApi.ChatterFeeds.getFeedElementsFromFeed(Network.getNetworkId(), ConnectApi.FeedType.UserProfile, 'me', 3, ConnectApi.FeedDensity.FewerUpdates, null, null, ConnectApi.FeedSortOrder.LastModifiedDateDesc, ConnectApi.FeedFilter.CommunityScoped);

```

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)`

Get a page of feed elements with comments in a threaded style from the `UserProfile` feed.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped` or `ConnectApi.FeedFilter.AuthoredBy`.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter)`

Get a page of sorted and filtered feed elements from the case feed.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly)`

Get a page of sorted feed elements from a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter)`

Get a page of sorted and filtered feed elements from a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed)`

Get a page of sorted and filtered feed elements with comments in a threaded style for a record feed. Specify the number of elements per bundle and include no more than the specified number of comments per feed element. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter)`

Get a page of sorted and filtered feed elements from a case feed.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed)`

Get a page of filtered and sorted feed elements with comments in a threaded style from a case feed.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, String customFilter, Boolean threadedCommentsCollapsed)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix)`

Get feed elements from a feed filtered by a key prefix for a user.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from a feed filtered by a key prefix for a user.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements from a feed filtered by a key prefix for a user. Each feed element contains no more than the specified number of comments.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince)`

Get a page of feed elements from a feed filtered by a key prefix for a user. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsFromFilterFeedUpdatedSince(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)`

Get a page of feed elements from the `Company`, `DirectMessageModeration`, `Home`, and `Moderation` feeds. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, and `Moderation`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter)`

Get a page of filtered feed elements from the `Home` feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)`

Get a page of feed elements from the `Files`, `Groups`, `News`, `People`, and `Record` feeds. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Each feed element contains no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

One of these values:

-   `Files`
-   `Groups`
-   `News`
-   `People`
-   `Record`

**_subjectId_**

Type: String

If _feedType_ is `ConnectApi.Record`, _subjectId_ can be any record ID, including a group ID. Otherwise, it must be the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)`

Get a page of feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter)`

Get a page of filtered feed elements from a `UserProfile` feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

#### API Version

35.0

#### Available to Guest Users

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter)`

Get a page of filtered feed elements from a case feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly)`

Get a page of feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify the maximum number of feed elements in a bundle and whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter)`

Get a page of filtered feed elements from a record feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter. Specify the maximum number of feed elements in a bundle and whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter)`

Get a page of filtered feed elements from a case feed. Include only feed elements that have been updated since the time specified in the _updatedSince_ parameter.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedWithFeedElements(communityId, feedType, pageSize)`

Get information about a feed and a page of feed elements from the feed.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeedWithFeedElements(String communityId, ConnectApi.FeedType feedType, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      The type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`. `Landing` is valid only when _communityId_ is `internal`.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in 0, feed elements aren’t returned with the feed.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md#connectapifeed)

### `getFeedWithFeedElements(communityId, feedType, pageSize, recentCommentCount)`

Get a page of information about the feed and the feed elements with the specified number of comments per feed element from the feed.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFeedWithFeedElements(String communityId, ConnectApi.FeedType feedType, Integer pageSize, Integer recentCommentCount)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      The type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`. `Landing` is valid only when _communityId_ is `internal`.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in 0, feed elements aren’t returned with the feed.

- _recentCommentCount_

    - : Type: Integer

      Maximum number of comments to return with each feed element. The default value is 3.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md#connectapifeed)

### `getFilterFeed(communityId, subjectId, keyPrefix)`

Get a feed filtered by a key prefix for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFilterFeed(String communityId, String subjectId, String keyPrefix)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A *key prefix* is the first three characters of a record ID, which specifies the object type.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFilterFeed(communityId, subjectId, keyPrefix, sortParam)`

Get a sorted feed filtered by a key prefix for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Feed getFilterFeed(String communityId, String subjectId, String keyPrefix, ConnectApi.FeedType sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_sortParam_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.Feed`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed.md)

### `getFilterFeedDirectory(communityId, subjectId)`

Get a feed directory of filter feeds available to the context user.

#### API Version

30.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedDirectory getFilterFeedDirectory(String communityId, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

#### Return Value

Type: [`ConnectApi.FeedDirectory`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-directory.md)

This feed directory contains a list of filter feeds, which are the news feed filtered to include feed items whose parent is a specific entity type.

#### Usage

Call this method to return a directory containing a list of `ConnectApi.FeedDirectoryItem` objects. Each object contains a key prefix associated with an entity type the context user is following. A *key prefix* is the first three characters of a record ID, which specifies the object type.

Use key prefixes to filter the news feed so that it contains only feed items whose parent is the entity type associated with the key prefix. For example, get all the feed items whose parent is an Account. To get the feed items, pass a key prefix to the `ConnectApi.getFeedItemsFromFilterFeed` method.

The information about filter feeds never contains the key prefixes for users (`005`) or groups (`0F9`), but all users can use those key prefixes as filters.

The `ConnectApi.FeedDirectory.favorites` property is always empty when returned by a call to `getFilterFeedDirectory` because you can’t filter a news feed by favorites.

#### Example

This example calls `getFilterFeedDirectory` and loops through the returned `FeedDirectoryItem` objects to find the key prefixes the context user can use to filter their news feed. It then copies each `keyPrefix` value to a list. Finally, it passes one of the key prefixes from the list to the `getFeedItemsFromFilterFeed` method. The returned feed items include every feed item from the news feed whose parent is the entity type specified by the passed key prefix.


```apex
String communityId = null;
String subjectId = 'me';

// Create a list to populate with key prefixes. 
List<String> keyPrefixList = new List<String>();

// Prepopulate with User and Group record types
// which are available to all users.
keyPrefixList.add('005');
keyPrefixList.add('0F9');

System.debug(keyPrefixList);

// Get the key prefixes available to the context user.
ConnectApi.FeedDirectory myFeedDirectory = 
   ConnectApi.ChatterFeeds.getFilterFeedDirectory(null, 'me');

// Loop through the returned feeds list.
for (ConnectApi.FeedDirectoryItem i : myFeedDirectory.feeds) {
 
   // Grab each key prefix and add it to the list.
   keyPrefixList.add(i.keyPrefix);
}
System.debug(keyPrefixList);

// Use a key prefix from the list to filter the feed items in the news feed.
ConnectApi.FeedItemPage myFeedItemPage = 
   ConnectApi.ChatterFeeds.getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefixList[0]);
System.debug(myFeedItemPage);
```

### `getLike(communityId, likeId)`

Get a like on a post or comment.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLike getLike(String communityId, String likeId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _likeId_

    - : Type: String

      ID for a like.

#### Return Value

Type: [`ConnectApi.​Chatter​Like`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-like.md)

### `getLikesForComment(communityId, commentId)`

Get likes for a comment.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: [`ConnectApi.​Chatter​Like​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md)

### `getLikesForComment(communityId, commentId, pageParam, pageSize)`

Get a page of likes for a comment.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForComment(String communityId, String commentId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​Like​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md)

### `getLikesForFeedElement(communityId, feedElementId)`

Get likes for a feed element.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.ChatterLikePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md#connectapichatterlikepage)

If the feed element doesn’t support the `ChatterLikes` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getLikesForFeedElement(communityId, feedElementId, pageParam, pageSize)`

Get a page of likes for a feed element.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForFeedElement(String communityId, String feedElementId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ChatterLikePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md#connectapichatterlikepage)

If the feed element doesn’t support the `ChatterLikes` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getLinkMetadata(communityId, urls)`

Get link metadata for URLs.

#### API Version

42.0

#### Available to Guest Users

42.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.LinkMetadataCollection getLinkMetadata(String communityId, String urls)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _urls_

    - : Type: String

      Comma-separated list of URL-encoded URLs.

#### Return Value

Type: [`ConnectApi.LinkMetadataCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-link-metadata-collection.md#connectapilinkmetadatacollection)

### `getPinnedFeedElementsFromFeed(communityId, feedType, subjectId)`

Get pinned feed elements from a group or topic feed.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.PinnedFeedElements getPinnedFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      The type of feed. Valid values are `Record` and `Topics`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ must be a group ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID.

#### Return Value

Type: [`ConnectApi.PinnedFeedElements`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pinned-feed-element-collection.md#connectapipinnedfeedelements)

If the feed doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

In the UI, pinned feed elements don’t show all auxiliary information, such as comments, likes, interaction counts, or read by information. As a result, the `ConnectApi.PinnedFeedElements` output class doesn’t include all the information for these capabilities.

### `getReadByForFeedElement(communityId, feedElementId)`

Get information about who read a feed element and when.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ReadByPage getReadByForFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.ReadByPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-read-by-collection.md#connectapireadbypage)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getReadByForFeedElement(communityId, feedElementId, pageParam, pageSize)`

Get a page of information about who read a feed element and when.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ReadByPage getReadByForFeedElement(String communityId, String feedElementId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ReadByPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-read-by-collection.md#connectapireadbypage)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getRelatedPosts(communityId, feedElementId, filter, maxResults)`

Get posts related to the context feed element.

#### API Version

37.0

#### Available to Guest Users

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RelatedFeedPosts getRelatedPosts(String communityId, String feedElementId, ConnectApi.RelatedFeedPostType filter, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element. The feed element must be a question.

**_filter_**

Type: [`ConnectApi.RelatedFeedPostType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirelatedfeedposttype)

Specifies the type of related post. Values are:

-   `Answered`—Related questions that have at least one answer.
-   `BestAnswer`—Related questions that have a best answer.
-   `Generic`—All types of related questions, including answered, with a best answer, and unanswered.
-   `Unanswered`—Related questions that don’t have answers.

`Generic` is the default value.

**_maxResults_**

Type: Integer

The maximum number of results to return. You can return up to 25 results; 5 is the default.

#### Return Value

Type: [`ConnectApi.RelatedFeedPosts`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-abstract-related-feed-post-collection.md#connectapirelatedfeedposts)

In version 37.0 and later, related feed posts are questions.

Each related feed post has a score indicating how closely it’s related to the context feed post. We return related feed posts sorted by score, with the highest score first.

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `getStream(communityId, streamId)`

Get information about a Chatter feed stream.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStream getStream(String communityId, String streamId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _streamId_

    - : Type: String

      ID of the Chatter feed stream.

#### Return Value

Type: [`ConnectApi.ChatterStream`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream.md#connectapichatterstream)

### `getStream(communityId, streamId, globalScope)`

Get information about a Chatter feed stream, regardless of Experience Cloud site.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStream getStream(String communityId, String streamId, Boolean globalScope)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _streamId_

    - : Type: String

      ID of the Chatter feed stream.

- _globalScope_

    - : Type: Boolean

      Specifies whether to get streams from all the context user’s Experience Cloud sites, regardless of the _communityId_ value.

      If you know the _communityId_ for the stream, we recommend setting _globalScope_ to `false`.

#### Return Value

Type: [`ConnectApi.ChatterStream`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream.md#connectapichatterstream)

### `getStreams(communityId)`

Get the Chatter feed streams for the context user.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage getStreams(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

### `getStreams(communityId, sortParam)`

Get and sort the Chatter feed streams for the context user.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage getStreams(String communityId, ConnectApi.SortOrder sortParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

### `getStreams(communityId, pageParam, pageSize)`

Get a page of Chatter feed streams for the context user.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage getStreams(String communityId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

### `getStreams(communityId, pageParam, pageSize, sortParam)`

Get a sorted page of Chatter feed streams for the context user.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage getStreams(String communityId, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

### `getStreams(communityId, pageParam, pageSize, sortParam, globalScope)`

Get a sorted page of Chatter feed streams from all Enterprise Cloud sites for the context user.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage getStreams(String communityId, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam, Boolean globalScope)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

- _globalScope_

    - : Type: Boolean

      Specifies whether to get streams from all the context user’s Experience Cloud sites, regardless of the _communityId_ value.

      If you know the _communityId_ for the streams, we recommend setting _globalScope_ to `false`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

### `getSupportedEmojis()`

Get supported emojis for the org.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.SupportedEmojis getSupportedEmojis()`



#### Return Value

Type: [`ConnectApi.SupportedEmojis`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-supported-emojis-output.md)

#### Usage

To get the list, emojis must be enabled in your org.

### `getThreadsForFeedComment(communityId, commentId)`

Get threaded comments for a comment.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getThreadsForFeedComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the comment doesn’t support the `comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getThreadsForFeedComment(communityId, commentId, pageParam, pageSize)`

Get a page of threaded comments for a comment.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getThreadsForFeedComment(String communityId, String commentId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.CommentPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md#connectapicommentpage)

If the comment doesn’t support the `comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getThreadsForFeedComment(communityId, commentId, threadedCommentsCollapsed)`

Access the comments capability for a comment.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentsCapability getThreadsForFeedComment(String communityId, String commentId, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.CommentsCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comments-capability.md)

If the comment doesn’t support the `comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getTopUnansweredQuestions(communityId)` (Pilot)

Get top unanswered questions for the context user in aExperience Cloud site.

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getTopUnansweredQuestions(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopUnansweredQuestions(communityId, result) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgettopunansweredquestionscommunityid-result-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopUnansweredQuestions(communityId, filter)` (Pilot)

Get filtered top unanswered questions for the context user in an Experience Cloud site.

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getTopUnansweredQuestions(String communityId, ConnectApi.TopUnansweredQuestionsFilterType filter)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _filter_

    - : Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

      Specifies the filter for the feed. `UnansweredQuestionsWithCandidate​Answers` is the only valid value.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopUnansweredQuestions(communityId, filter, result) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgettopunansweredquestionscommunityid-filter-result-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopUnansweredQuestions(communityId, pageSize)` (Pilot)

Get a page of top unanswered questions for the context user in an Experience Cloud site.

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getTopUnansweredQuestions(String communityId, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 0 through 10. If you pass in `null`, the default size is 5.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopUnansweredQuestions(communityId, pageSize, result) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgettopunansweredquestionscommunityid-pagesize-result-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopUnansweredQuestions(communityId, filter, pageSize)` (Pilot)

Get a page of filtered top unanswered questions for the context user in an Experience Cloud site.

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getTopUnansweredQuestions(String communityId, ConnectApi.FeedFilter filter, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _filter_

    - : Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

      Specifies the filter for the feed. `UnansweredQuestionsWithCandidate​Answers` is the only valid value.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 0 through 10. If you pass in `null`, the default size is 5.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopUnansweredQuestions(communityId, filter, pageSize, result) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgettopunansweredquestionscommunityid-filter-pagesize-result-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getVotesForComment(communityId, commentId, vote)`

Get the first page of users who upvoted or downvoted a comment.

#### API Version

42.0

#### Available to Guest Users

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VotePage getVotesForComment(String communityId, String commentId, ConnectApi.UpDownVoteValue vote)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _vote_

    - : Type: [`ConnectApi.UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)

      Specifies the value of the vote for the feed element. Values are:

      -   `Down`
      -   `Up`

      You can’t specify `None`.

#### Return Value

Type: [`ConnectApi.VotePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-vote-collection.md#connectapivotepage)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getVotesForComment(communityId, commentId, vote, pageParam, pageSize)`

Get a page of users who upvoted or downvoted a comment.

#### API Version

42.0

#### Available to Guest Users

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VotePage getVotesForComment(String communityId, String commentId, ConnectApi.UpDownVoteValue vote, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _vote_

    - : Type: [`ConnectApi.UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)

      Specifies the value of the vote for the feed element. Values are:

      -   `Down`
      -   `Up`

      You can’t specify `None`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.VotePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-vote-collection.md#connectapivotepage)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getVotesForFeedElement(communityId, feedElementId, vote)`

Get the first page of users who upvoted or downvoted a feed element.

#### API Version

42.0

#### Available to Guest Users

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VotePage getVotesForFeedElement(String communityId, String feedElementId, ConnectApi.UpDownVoteValue vote)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _vote_

    - : Type: [`ConnectApi.UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)

      Specifies the value of the vote for the feed element. Values are:

      -   `Down`
      -   `Up`

      You can’t specify `None`.

#### Return Value

Type: [`ConnectApi.VotePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-vote-collection.md#connectapivotepage)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `getVotesForFeedElement(communityId, feedElementId, vote, pageParam, pageSize)`

Get a page of users who upvoted or downvoted a feed element.

#### API Version

42.0

#### Available to Guest Users

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VotePage getVotesForFeedElement(String communityId, String feedElementId, ConnectApi.UpDownVoteValue vote, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _vote_

    - : Type: [`ConnectApi.UpDownVoteValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiupdownvotevalue)

      Specifies the value of the vote for the feed element. Values are:

      -   `Down`
      -   `Up`

      You can’t specify `None`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.VotePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-vote-collection.md#connectapivotepage)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `isCommentEditableByMe(communityId, commentId)`

Discover whether the context user can edit a comment.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedEntityIsEditable isCommentEditableByMe(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

#### Return Value

Type: [`ConnectApi.FeedEntityIsEditable`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-entity-is-editable.md#connectapifeedentityiseditable)

If the comment doesn’t support the `edit` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

**See Also**  


-   [Edit a Comment](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-comment.html)

### `isFeedElementEditableByMe(communityId, feedElementId)`

Discover whether the context user can edit a feed element.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedEntityIsEditable isFeedElementEditableByMe(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element. Feed items are the only type of feed element that can be edited.

#### Return Value

Type: [`ConnectApi.FeedEntityIsEditable`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-entity-is-editable.md#connectapifeedentityiseditable)

If the feed element doesn’t support the `edit` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

**See Also**  


-   [Edit a Feed Element](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-feed-element.html)
-   [Edit a Question Title and Post](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-edit-question-title-post.html)

### `isModified(communityId, feedType, subjectId, since)`

Discover whether a news feed has been updated or changed. Use this method to poll a news feed for updates.

**important:** This feature is available through a Feed Polling pilot program. This pilot program is closed and not accepting new participants.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedModifiedInfo isModified(String communityId, ConnectApi.FeedType feedType, String subjectId, String since)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Specifies the type of feed. The only supported type is `News`

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _since_

    - : Type: String

      An opaque token containing information about the last modified date of the feed. Retrieve this token from the [`FeedElementPage.isModifiedToken`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage) property.

#### Return Value

Type: [`ConnectApi.Feed​ModifiedInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-modified-info.md)

### `likeComment(communityId, commentId)`

Like a comment for the context user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLike likeComment(String communityId, String commentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID for a comment.

#### Return Value

Type: [`ConnectApi.​Chatter​Like`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-like.md)

If the context user has already liked the comment, this method is a non-operation and returns the existing like.

### `likeFeedElement(communityId, feedElementId)`

Like a feed element.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLike likeFeedElement(String communityId, String feedElementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

#### Return Value

Type: [`ConnectApi.ChatterLike`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-like.md#connectapichatterlike)

If the feed element doesn’t support the `ChatterLikes` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
ConnectApi.ChatterLike chatterLike = ConnectApi.ChatterFeeds.likeFeedElement(null, '0D5D0000000KuGh');
```

### `postCommentToFeedElement(communityId, feedElementId, text)`

Post a plain-text comment to a feed element.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment postCommentToFeedElement(String communityId, String feedElementId, String text)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _text_

    - : Type: String

      Text of the comment. A comment can contain up to 10,000 characters.

#### Return Value

Type: [`ConnectApi.Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md#connectapicomment)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
ConnectApi.Comment comment = ConnectApi.ChatterFeeds.postCommentToFeedElement(null, '0D5D0000000KuGh', 'I agree with the proposal.' );
```

### `postCommentToFeedElement(communityId, feedElementId, comment, feedElementFileUpload)`

Post a rich-text comment to a feed element. Use this method to include mentions and to attach a file.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment postCommentToFeedElement(String communityId, String feedElementId, ConnectApi.CommentInput comment, ConnectApi.BinaryInput feedElementFileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _comment_

    - : Type: [`ConnectApi.CommentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-comment.md#connectapicommentinput)

      The comment body, including text and mentions, and capabilities, such as information about an attached file. A comment can contain up to 10,000 characters.

- _feedElementFileUpload_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      A new binary file to attach to the comment, or `null`. If you specify a binary file, specify the title and description of the file in the _comment_ parameter.

#### Return Value

Type: [`ConnectApi.Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md#connectapicomment)

If the feed element doesn’t support the `Comments` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example for Posting a Comment with Mentions

You can post comments with mentions two ways. Use the [ConnectApiHelper repository on GitHub](https://github.com/forcedotcom/ConnectApiHelper) to write a single line of code, or use this method example.


```apex
String communityId = null;
String feedElementId = '0D5D0000000KtW3';

ConnectApi.CommentInput commentInput = new ConnectApi.CommentInput();
ConnectApi.MentionSegmentInput mentionSegmentInput = new ConnectApi.MentionSegmentInput();
ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

textSegmentInput.text = 'Does anyone in this group have an idea? ';
messageBodyInput.messageSegments.add(textSegmentInput);

mentionSegmentInput.id = '005D00000000oOT';
messageBodyInput.messageSegments.add(mentionSegmentInput);

commentInput.body = messageBodyInput;

ConnectApi.Comment commentRep = ConnectApi.ChatterFeeds.postCommentToFeedElement(communityId, feedElementId, commentInput, null);
```

#### Example for Posting a Comment with an Existing File


```apex
String feedElementId = '0D5D0000000KtW3';

ConnectApi.CommentInput commentInput = new ConnectApi.CommentInput();

ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

textSegmentInput.text = 'I attached this file from Salesforce Files.';

messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageBodyInput.messageSegments.add(textSegmentInput);
commentInput.body = messageBodyInput;

ConnectApi.CommentCapabilitiesInput commentCapabilitiesInput = new ConnectApi.CommentCapabilitiesInput();
ConnectApi.ContentCapabilityInput contentCapabilityInput = new ConnectApi.ContentCapabilityInput();

commentCapabilitiesInput.content = contentCapabilityInput;
contentCapabilityInput.contentDocumentId = '069D00000001rNJ';

commentInput.capabilities = commentCapabilitiesInput;

ConnectApi.Comment commentRep = ConnectApi.ChatterFeeds.postCommentToFeedElement(Network.getNetworkId(), feedElementId, commentInput, null);


```

#### Example for Posting a Comment with a New File


```apex
String feedElementId = '0D5D0000000KtW3';

ConnectApi.CommentInput commentInput = new ConnectApi.CommentInput();

ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

textSegmentInput.text = 'Enjoy this new file.';

messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageBodyInput.messageSegments.add(textSegmentInput);
commentInput.body = messageBodyInput;

ConnectApi.CommentCapabilitiesInput commentCapabilitiesInput = new ConnectApi.CommentCapabilitiesInput();
ConnectApi.ContentCapabilityInput contentCapabilityInput = new ConnectApi.ContentCapabilityInput();

commentCapabilitiesInput.content = contentCapabilityInput;
contentCapabilityInput.title = 'Title';

commentInput.capabilities = commentCapabilitiesInput;

String text = 'These are the contents of the new file.';
Blob myBlob = Blob.valueOf(text);
ConnectApi.BinaryInput binInput = new ConnectApi.BinaryInput(myBlob, 'text/plain', 'fileName');

ConnectApi.Comment commentRep = ConnectApi.ChatterFeeds.postCommentToFeedElement(Network.getNetworkId(), feedElementId, commentInput, binInput);

```

#### Example for Posting a Rich-Text Comment with an Inline Image

You can post rich-text comments with inline images and mentions two ways. Use the [ConnectApiHelper repository on GitHub](https://github.com/forcedotcom/ConnectApiHelper) to write a single line of code, or use this method example. In this example, the image file is existing content that has already been uploaded to Salesforce.


```apex
String communityId = null;
String feedElementId = '0D5R0000000SBEr';
String imageId = '069R00000000IgQ';
String mentionedUserId = '005R0000000DiMz'; 

ConnectApi.CommentInput input = new ConnectApi.CommentInput();
ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;
ConnectApi.MentionSegmentInput mentionSegment;
ConnectApi.MarkupBeginSegmentInput markupBeginSegment;
ConnectApi.MarkupEndSegmentInput markupEndSegment;
ConnectApi.InlineImageSegmentInput inlineImageSegment;

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();


markupBeginSegment = new ConnectApi.MarkupBeginSegmentInput();
markupBeginSegment.markupType = ConnectApi.MarkupType.Bold;
messageInput.messageSegments.add(markupBeginSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = 'Hello ';
messageInput.messageSegments.add(textSegment);

mentionSegment = new ConnectApi.MentionSegmentInput();
mentionSegment.id = mentionedUserId;
messageInput.messageSegments.add(mentionSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = '!';
messageInput.messageSegments.add(textSegment);

markupEndSegment = new ConnectApi.MarkupEndSegmentInput();
markupEndSegment.markupType = ConnectApi.MarkupType.Bold;
messageInput.messageSegments.add(markupEndSegment);

inlineImageSegment = new ConnectApi.InlineImageSegmentInput();
inlineImageSegment.altText = 'image one';
inlineImageSegment.fileId = imageId;
messageInput.messageSegments.add(inlineImageSegment);

input.body = messageInput;

ConnectApi.ChatterFeeds.postCommentToFeedElement(communityId, feedElementId, input, null);
```

#### Example for Posting a Rich-Text Comment with a Code Block


```apex
String communityId = null;
String feedElementId = '0D5R0000000SBEr';
String codeSnippet = '<html>\n\t<body>\n\t\tHello, world!\n\t</body>\n</html>';

ConnectApi.CommentInput input = new ConnectApi.CommentInput();
ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;
ConnectApi.MarkupBeginSegmentInput markupBeginSegment;
ConnectApi.MarkupEndSegmentInput markupEndSegment;

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

markupBeginSegment = new ConnectApi.MarkupBeginSegmentInput();
markupBeginSegment.markupType = ConnectApi.MarkupType.Code;
messageInput.messageSegments.add(markupBeginSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = codeSnippet;
messageInput.messageSegments.add(textSegment);

markupEndSegment = new ConnectApi.MarkupEndSegmentInput();
markupEndSegment.markupType = ConnectApi.MarkupType.Code;
messageInput.messageSegments.add(markupEndSegment);

input.body = messageInput;

ConnectApi.ChatterFeeds.postCommentToFeedElement(communityId, feedElementId, input, null);
```

### `postFeedElement(communityId, subjectId, feedElementType, text)`

Post a plain-text feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement postFeedElement(String communityId, String subjectId, ConnectApi.FeedElementType feedElementType, String text)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      The ID of the parent this feed element is being posted to. This value can be the ID of a user, group, or record, or the string `me` to indicate the context user.

- _feedElementType_

    - : Type: [`ConnectApi.​FeedElement​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedelementtype)

      The only possible value is `FeedItem`.

- _text_

    - : Type: String

      The text of the feed element. A feed element can contain up to 10,000 characters.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

#### Example


```apex
ConnectApi.FeedElement feedElement = ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), '0F9d0000000TreH', ConnectApi.FeedElementType.FeedItem, 'On vacation this week.');
```

### `postFeedElement(communityId, feedElement)`

Post a rich-text feed element. Include mentions and hashtag topics, attach already uploaded files to a feed element, and associate action link groups with a feed element. You can also use this method to share a feed element and add a comment.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement postFeedElement(String communityId, ConnectApi.FeedElementInput feedElement)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElement_

    - : Type: [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md)

      Specify rich text, including mentions. Optionally, specify a link, a poll, or up to 10 existing files.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

#### Example for Posting a Feed Element with a Mention

You can post feed elements with mentions two ways. Use the [ConnectApiHelper repository on GitHub](https://github.com/forcedotcom/ConnectApiHelper) to write a single line of code, or use this method example.


```apex
ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
ConnectApi.MentionSegmentInput mentionSegmentInput = new ConnectApi.MentionSegmentInput();
ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

mentionSegmentInput.id = '005RR000000Dme9';
messageBodyInput.messageSegments.add(mentionSegmentInput);

textSegmentInput.text = 'Could you take a look?';
messageBodyInput.messageSegments.add(textSegmentInput);

feedItemInput.body = messageBodyInput;
feedItemInput.feedElementType = ConnectApi.FeedElementType.FeedItem;
feedItemInput.subjectId = '0F9RR0000004CPw';

ConnectApi.FeedElement feedElement = ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), feedItemInput);
```

#### Example for Posting a Feed Element with Existing Content


```apex
// Define the FeedItemInput object to pass to postFeedElement
ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
feedItemInput.subjectId = 'me';

ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();
textSegmentInput.text = 'Would you please review these docs?';

// The MessageBodyInput object holds the text in the post
ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageBodyInput.messageSegments.add(textSegmentInput);
feedItemInput.body = messageBodyInput;

// The FeedElementCapabilitiesInput object holds the capabilities of the feed item.
// For this feed item, we define a files capability to hold the file(s).

List<String> fileIds = new List<String>();
fileIds.add('069xx00000000QO');
fileIds.add('069xx00000000QT');
fileIds.add('069xx00000000Qn');
fileIds.add('069xx00000000Qi');
fileIds.add('069xx00000000Qd');

ConnectApi.FilesCapabilityInput filesInput = new ConnectApi.FilesCapabilityInput();
filesInput.items = new List<ConnectApi.FileIdInput>();

for (String fileId : fileIds) {
    ConnectApi.FileIdInput idInput = new ConnectApi.FileIdInput();
    idInput.id = fileId;
    filesInput.items.add(idInput);
}

ConnectApi.FeedElementCapabilitiesInput feedElementCapabilitiesInput = new ConnectApi.FeedElementCapabilitiesInput();
feedElementCapabilitiesInput.files = filesInput;

feedItemInput.capabilities = feedElementCapabilitiesInput;

// Post the feed item. 
ConnectApi.FeedElement feedElement = ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), feedItemInput);

```

#### Example for Posting a Rich-Text Feed Element with an Inline Image

You can post rich-text feed elements with inline images and mentions two ways. Use the [ConnectApiHelper repository on GitHub](https://github.com/forcedotcom/ConnectApiHelper) to write a single line of code, or use this method example. In this example, the image file is existing content that has already been uploaded to Salesforce. The post also includes text and a mention.


```apex
String communityId = null;
String imageId = '069D00000001INA'; 
String mentionedUserId = '005D0000001QNpr'; 
String targetUserOrGroupOrRecordId  = '005D0000001Gif0';
ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
input.subjectId = targetUserOrGroupOrRecordId;
input.feedElementType = ConnectApi.FeedElementType.FeedItem;

ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;
ConnectApi.MentionSegmentInput mentionSegment;
ConnectApi.MarkupBeginSegmentInput markupBeginSegment;
ConnectApi.MarkupEndSegmentInput markupEndSegment;
ConnectApi.InlineImageSegmentInput inlineImageSegment;

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

markupBeginSegment = new ConnectApi.MarkupBeginSegmentInput();
markupBeginSegment.markupType = ConnectApi.MarkupType.Bold;
messageInput.messageSegments.add(markupBeginSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = 'Hello ';
messageInput.messageSegments.add(textSegment);

mentionSegment = new ConnectApi.MentionSegmentInput();
mentionSegment.id = mentionedUserId;
messageInput.messageSegments.add(mentionSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = '!';
messageInput.messageSegments.add(textSegment);

markupEndSegment = new ConnectApi.MarkupEndSegmentInput();
markupEndSegment.markupType = ConnectApi.MarkupType.Bold;
messageInput.messageSegments.add(markupEndSegment);

inlineImageSegment = new ConnectApi.InlineImageSegmentInput();
inlineImageSegment.altText = 'image one';
inlineImageSegment.fileId = imageId;
messageInput.messageSegments.add(inlineImageSegment);

input.body = messageInput;

ConnectApi.ChatterFeeds.postFeedElement(communityId, input);

```

#### Example for Posting a Rich-Text Feed Element with a Code Block


```apex
String communityId = null;
String targetUserOrGroupOrRecordId  = 'me';
String codeSnippet = '<html>\n\t<body>\n\t\tHello, world!\n\t</body>\n</html>';
ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
input.subjectId = targetUserOrGroupOrRecordId;
input.feedElementType = ConnectApi.FeedElementType.FeedItem;

ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;
ConnectApi.MarkupBeginSegmentInput markupBeginSegment;
ConnectApi.MarkupEndSegmentInput markupEndSegment;

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

markupBeginSegment = new ConnectApi.MarkupBeginSegmentInput();
markupBeginSegment.markupType = ConnectApi.MarkupType.Code;
messageInput.messageSegments.add(markupBeginSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = codeSnippet;
messageInput.messageSegments.add(textSegment);

markupEndSegment = new ConnectApi.MarkupEndSegmentInput();
markupEndSegment.markupType = ConnectApi.MarkupType.Code;
messageInput.messageSegments.add(markupEndSegment);

input.body = messageInput;

ConnectApi.ChatterFeeds.postFeedElement(communityId, input);

```

#### Example for Sharing a Feed Element (in Version 39.0 and Later)


```apex
// Define the FeedItemInput object to pass to postFeedElement
ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
feedItemInput.subjectId = 'me';
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();
textSegmentInput.text = 'Look at this post I'm sharing.';
// The MessageBodyInput object holds the text in the post
ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageBodyInput.messageSegments.add(textSegmentInput);
feedItemInput.body = messageBodyInput;

ConnectApi.FeedEntityShareCapabilityInput shareInput = new ConnectApi.FeedEntityShareCapabilityInput();
shareInput.feedEntityId = '0D5R0000000SEbc';
ConnectApi.FeedElementCapabilitiesInput feedElementCapabilitiesInput = new
ConnectApi.FeedElementCapabilitiesInput();
feedElementCapabilitiesInput.feedEntityShare = shareInput;
feedItemInput.capabilities = feedElementCapabilitiesInput;
// Post the feed item.
ConnectApi.FeedElement feedElement =
ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), feedItemInput);

```

#### Example for Sending a Direct Message


```apex
// Define the FeedItemInput object to pass to postFeedElement
ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
 
ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();
textSegmentInput.text = 'Thanks for attending my presentation test run this morning. Send me any feedback.';
 
// The MessageBodyInput object holds the text in the post
ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageBodyInput.messageSegments.add(textSegmentInput);
feedItemInput.body = messageBodyInput;
 
// The FeedElementCapabilitiesInput object holds the capabilities of the feed item.
// For this feed item, we define a direct message capability to hold the member(s) and the subject.
 
List<String> memberIds = new List<String>();
memberIds.add('005B00000016OUQ');
memberIds.add('005B0000001rIN6');
 
ConnectApi.DirectMessageCapabilityInput dmInput = new ConnectApi.DirectMessageCapabilityInput();
dmInput.subject = 'Thank you!';
dmInput.membersToAdd = memberIds;
 
ConnectApi.FeedElementCapabilitiesInput feedElementCapabilitiesInput = new ConnectApi.FeedElementCapabilitiesInput();
feedElementCapabilitiesInput.directMessage = dmInput;
 
feedItemInput.capabilities = feedElementCapabilitiesInput;
 
// Post the feed item. 
ConnectApi.FeedElement feedElement = ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), feedItemInput);

```

### `postFeedElementBatch(communityId, feedElements)`

Post a list of feed elements.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] postFeedElementBatch(String communityId, List<ConnectApi.BatchInput> feedElements)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElements_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.BatchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-batch.md)>

      The list can contain up to 500 `ConnectApi.BatchInput` objects. In the `ConnectApi.BatchInput` constructor, the input object must be a concrete instance of the abstract [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md) class.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md) object.

The returned objects correspond to each of the input objects and are returned in the same order as the input objects.

The method call fails only if an error occurs that affects the entire operation (such as a parsing failure). If an individual object causes an error, the error is embedded within the `ConnectApi.BatchResult` list.

#### Usage

Use this method to post a list of feed elements efficiently. Create a list containing up to 500 objects and insert them all for the cost of one DML statement.

In version 36.0 and later, you can attach only one already uploaded file to each post. The [`ConnectApi.BatchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-batch.md) has three constructors, but the `postFeedElementBatch` method supports only `ConnectApi.BatchInput(Object input)` in version 35.0 and later. This constructor doesn’t support a binary input.

In version 32.0–35.0, this method supports both `ConnectApi.BatchInput(Object input)` and `ConnectApi.BatchInput(Object input, ConnectApi.BinaryInput binary)` constructors. The `ConnectApi.BatchInput(Object input, ConnectApi.BinaryInput binary)` constructor allows for a single binary input.

In each constructor, the input object must be an instance of [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md).

#### Example

This trigger bulk posts to the feeds of newly inserted accounts.


```apex
trigger postFeedItemToAccount on Account (after insert) {
    Account[] accounts = Trigger.new;
    
    // Bulk post to the account feeds.

    List<ConnectApi.BatchInput> batchInputs = new List<ConnectApi.BatchInput>();

    for (Account a : accounts) {
        ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();

        input.subjectId = a.id;
        
        ConnectApi.MessageBodyInput body = new ConnectApi.MessageBodyInput();
        body.messageSegments = new List<ConnectApi.MessageSegmentInput>();

        ConnectApi.TextSegmentInput textSegment = new ConnectApi.TextSegmentInput();
        textSegment.text = 'Let\'s win the ' + a.name + ' account.';

        body.messageSegments.add(textSegment);
        input.body = body;

        ConnectApi.BatchInput batchInput = new ConnectApi.BatchInput(input);
        batchInputs.add(batchInput);
    }

    ConnectApi.ChatterFeeds.postFeedElementBatch(Network.getNetworkId(), batchInputs);
}
```

### `publishDraftFeedElement(communityId, feedElementId, feedElement)`

Publish a draft feed element.

#### API Version

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement publishDraftFeedElement(String communityId, String feedElementId, ConnectApi.FeedElementInput feedElement)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element to publish.

- _feedElement_

    - : Type: [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md#connectapifeedelementinput)

      Use this optional parameter to edit your draft before publishing.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md#connectapifeedelement)

The published feed element has a new ID.

### `searchFeedElements(communityId, q)`

Get the first page of feed elements that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, sortParam)`

Get the first page of sorted feed elements that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, threadedCommentsCollapsed)`

Get the feed elements and comments that match the search criteria.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, pageParam, pageSize)`

Get a page of feed elements that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed)`

Get a page of feed elements with comments in a threaded style that match the search criteria.

#### API Version

44.0

#### Available to Guest Users

44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, String pageParam, Integer pageSize, Boolean threadedCommentsCollapsed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-pageparam-pagesize-threadedcommentscollapsed-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements that match the search criteria. Each feed element includes no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElements(String communityId, String q, Integer recentCommentCount, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, q)`

Get the feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from the `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview` feeds that match the search criteria. Each feed element includes no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)`

Get a page of sorted and filtered feed elements from the `Home` feed that match the search criteria. Each feed element includes no more than the specified number of comments.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

When the _sortParam_ is `MostViewed`, you must pass in `null` for the _pageParam_.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

When the _sortParam_ is `MostViewed`, the _pageSize_ must be a value from 1 to 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, q)`

Search up to 5,000 of the most recent feed elements in a feed for a subject ID that match the search string. Feed elements are returned in order of most recent activity.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from a feed for a record or user that match the search criteria.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Order of feed items in the feed.

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Search term. Searches keywords in the user or group name. A minimum of one character is required. This parameter doesn’t support wildcards. This parameter is required.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from a feed that match the search criteria. Each feed element includes no more than the specified number of comments.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)`

Get a page of sorted and filtered feed elements from a `UserProfile` feed that match the search criteria.

#### API Version

35.0

#### Available to Guest Users

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

One or more keywords to search for in the feed elements visible to the context user. The search string can contain wildcards and must contain at least two characters that aren’t wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter)`

Get a page of sorted and filtered feed elements from a case feed that match the search criteria.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

One or more keywords to search for in the feed elements visible to the context user. The search string can contain wildcards and must contain at least two characters that aren’t wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)`

Get a page of sorted feed elements from a feed for a record or user that match the search criteria. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

31.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter)`

Get a page of sorted and filtered feed elements from a feed for a record or user that match the search criteria. Each feed element includes no more than the specified number of comments. Specify whether to return feed elements posted by internal (non-Experience Cloud site) users only.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, ConnectApi.FeedFilter filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter)`

Get a page of sorted and filtered feed elements from a case feed that match the search criteria.

#### API Version

40.0

#### Available to Guest Users

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, String customFilter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-customfilter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q)`

Get the feed elements from a feed filtered by a key prefix that match the search criteria.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from a feed filtered by a key prefix that match the search criteria.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed elements from a feed filtered by a key prefix that match the search criteria. Each feed element includes no more than the specified number of comments.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage searchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchStreams(communityId, q)`

Search the Chatter feed streams for the context user.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage searchStreams(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchStreams(communityId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchstreamscommunityid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchStreams(communityId, q, sortParam)`

Search and sort the Chatter feed streams for the context user.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage searchStreams(String communityId, String q, ConnectApi.SortOrder sortParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchStreams(communityId, q, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchstreamscommunityid-q-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchStreams(communityId, q, pageParam, pageSize)`

Search the Chatter feed streams for the context user and return a page of results.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage searchStreams(String communityId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchStreams(communityId, q, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchstreamscommunityid-q-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchStreams(communityId, q, pageParam, pageSize, sortParam)`

Search the Chatter feed streams for the context user and return a sorted page of results.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage searchStreams(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchStreams(communityId, q, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchstreamscommunityid-q-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope)`

Search the Chatter feed streams from all Experience Cloud sites for the context user and return a sorted page of results.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStreamPage searchStreams(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam, Boolean globalScope)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

- _globalScope_

    - : Type: Boolean

      Specifies whether to get streams from all the context user’s Experience Cloud sites, regardless of the _communityId_ value. If you know the _communityId_ for the streams, we recommend setting _globalScope_ to `false`.

#### Return Value

Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

### `setCommentIsVerified(communityId, commentId, isVerified)`

Mark a comment as verified or unverified.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VerifiedCapability setCommentIsVerified(String communityId, String commentId, Boolean isVerified)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment on a question post. Only one comment on a question post can be marked as verified.

- _isVerified_

    - : Type: Boolean

      Specifies whether to mark the comment as verified (`true`) or unverified (`false`).

      Only verified comments can be marked as unverified, and only unverified comments can be marked as verified.

#### Return Value

Type: [`ConnectApi.VerifiedCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-verified-capability.md#connectapiverifiedcapability)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setCommentIsVerifiedByAnonymized(communityId, commentId, isVerified, isVerifiedByAnonymized)`

Mark a comment as verified by an anonymous user.

#### API Version

43.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.VerifiedCapability setCommentIsVerifiedByAnonymized(String communityId, String commentId, Boolean isVerified, Boolean isVerifiedByAnonymized)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment on a question post. Only one comment on a question post can be marked as verified.

- _isVerified_

    - : Type: Boolean

      Specifies whether to mark the comment as verified (`true`) or unverified (`false`).

      Only verified comments can be marked as unverified, and only unverified comments can be marked as verified.

- _isVerifiedByAnonymized_

    - : Type: Boolean

      Specifies whether to mark the comment as verified by an anonymous user (`true`).

      If a user previously verified a comment and then requested the activity to be deleted, use `isVerifiedByAnonymized` to maintain the verification and anonymize the value of `lastVerifiedByUser`.

      You can’t set `isVerified` and `isVerifiedByAnonymized` to `true` at the same time. `isVerifiedByAnonymized` can be set to `true` only if `isVerified` is already set to `true`.

      You can’t set `isVerifiedByAnonymized` to `false`. After `isVerifiedByAnonymized` is set to `true`, it can be undone only when another user marks the comment as unverified and then reverifies the comment.

#### Return Value

Type: [`ConnectApi.VerifiedCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-verified-capability.md#connectapiverifiedcapability)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setCommentVote(communityId, commentId, upDownVote)`

Upvote or downvote a comment.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UpDownVoteCapability setCommentVote(String communityId, String commentId, ConnectApi.UpDownVoteCapabilityInput upDownVote)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _upDownVote_

    - : Type: [`ConnectApi.UpDownVoteCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-up-down-vote-capability.md#connectapiupdownvotecapabilityinput)

      A `ConnectApi.UpDownVoteCapabilityInput` object that includes your vote.

#### Return Value

Type: [`ConnectApi.UpDownVoteCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-up-down-vote-capability.md#connectapiupdownvotecapability)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setFeedCommentStatus(communityId, commentId, status)`

Set the status of a comment.

#### API Version

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.StatusCapability setFeedCommentStatus(String communityId, String commentId, ConnectApi.StatusCapabilityInput status)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _status_

    - : Type: [`ConnectApi.StatusCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-status-capability.md#connectapistatuscapabilityinput)

      A `ConnectApi.StatusCapabilityInput` object that includes the status you want to set.

#### Return Value

Type: [`ConnectApi.StatusCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-status-capability.md#connectapistatuscapability)

If the comment doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

Only users with the Can Approve Feed Post and Comment permission can set the status of a feed post or comment.

### `setFeedElementIsClosed(communityId, feedElementId, isClosed)`

Set a feed element to closed.

Users can’t edit (specifically the feed item body or title), comment on, or delete a closed feed element. If the closed feed element is a poll, users can’t vote on it. Users can’t edit (specifically the comment body) or delete a comment on a closed feed element or select or remove it as best answer.

Admins and moderators can edit and delete closed feed elements and comments on closed feed elements. Admins and moderators can select or remove the best answer status on comments on closed feed elements.

#### API Version

43.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CloseCapability setFeedElementIsClosed(String communityId, String feedElementId, Boolean isClosed)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _isClosed_

    - : Type: Boolean

      Specifies whether to set the feed element to closed (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.CloseCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-close-capability.md#connectapiclosecapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setFeedElementVote(communityId, feedElementId, upDownVote)`

Upvote or downvote a feed element.

#### API Version

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UpDownVoteCapability setFeedElementVote(String communityId, String feedElementId, ConnectApi.UpDownVoteCapabilityInput upDownVote)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _upDownVote_

    - : Type: [`ConnectApi.UpDownVoteCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-up-down-vote-capability.md#connectapiupdownvotecapabilityinput)

      A `ConnectApi.UpDownVoteCapabilityInput` object that includes your vote.

#### Return Value

Type: [`ConnectApi.UpDownVoteCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-up-down-vote-capability.md#connectapiupdownvotecapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setFeedEntityStatus(communityId, feedElementId, status)`

Set the status of a feed post.

#### API Version

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.StatusCapability setFeedEntityStatus(String communityId, String feedElementId, ConnectApi.StatusCapabilityInput status)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _status_

    - : Type: [`ConnectApi.StatusCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-status-capability.md#connectapistatuscapabilityinput)

      A `ConnectApi.StatusCapabilityInput` object that includes the status you want to set.

#### Return Value

Type: [`ConnectApi.StatusCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-status-capability.md#connectapistatuscapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Usage

Only users with the Can Approve Feed Post and Comment permission can set the status of a feed post or comment.

### `setIsMutedByMe(communityId, feedElementId, isMutedByMe)`

Mute or unmute a feed element.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.MuteCapability setIsMutedByMe(String communityId, String feedElementId, Boolean isMutedByMe)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _isMutedByMe_

    - : Type: Boolean

      Indicates whether the feed element is muted for the context user. Default value is `false`.

#### Return Value

Type: [`ConnectApi.MuteCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-mute-capability.md)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setIsReadByMe(communityId, feedElementId, readBy)`

Mark a feed element as read for the context user using an input class.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ReadByCapability setIsReadByMe(String communityId, String feedElementId, ConnectApi.ReadByCapabilityInput readBy)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element to mark as read.

- _readBy_

    - : Type: [`ConnectApi.ReadByCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-read-by-capability.md#connectapireadbycapabilityinput)

      A `ConnectApi.ReadByCapabilityInput` body indicating to mark the feed elements as read.

#### Return Value

Type: [`ConnectApi.ReadByCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-read-by-capability.md#connectapireadbycapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `setIsReadByMe(communityId, feedElementId, isReadByMe)`

Mark a feed element as read for the context user.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ReadByCapability setIsReadByMe(String communityId, String feedElementId, Boolean isReadByMe)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element to mark as read.

- _isReadByMe_

    - : Type: Boolean

      Specifies to mark the feed element as read (`true`) for the context user.

#### Return Value

Type: [`ConnectApi.ReadByCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-read-by-capability.md#connectapireadbycapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updateComment(communityId, commentId, comment)`

Edit a comment.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment updateComment(String communityId, String commentId, ConnectApi.CommentInput comment)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment to be edited.

- _comment_

    - : Type: [`ConnectApi.CommentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-comment.md#connectapicommentinput)

      Information about the comment to be edited.

#### Return Value

Type: [`ConnectApi.Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md#connectapicomment)

If the comment doesn’t support the `edit` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
String commentId;
String communityId = Network.getNetworkId();

// Get the last feed item created by the context user.
List<FeedItem> feedItems = [SELECT Id FROM FeedItem WHERE CreatedById = :UserInfo.getUserId() ORDER BY CreatedDate DESC];
if (feedItems.isEmpty()) {
    // Return null within anonymous apex.
    return null;
}
String feedElementId = feedItems[0].id;

ConnectApi.CommentPage commentPage = ConnectApi.ChatterFeeds.getCommentsForFeedElement(communityId, feedElementId);
if (commentPage.items.isEmpty()) {
    // Return null within anonymous apex.
    return null;
}
commentId = commentPage.items[0].id;

ConnectApi.FeedEntityIsEditable isEditable = ConnectApi.ChatterFeeds.isCommentEditableByMe(communityId, commentId);

if (isEditable.isEditableByMe == true){
    ConnectApi.CommentInput commentInput = new ConnectApi.CommentInput();
    ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
    ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

    messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

    textSegmentInput.text = 'This is my edited comment.';
    messageBodyInput.messageSegments.add(textSegmentInput);

    commentInput.body = messageBodyInput;

    ConnectApi.Comment editedComment = ConnectApi.ChatterFeeds.updateComment(communityId, commentId, commentInput);
}

```

### `updateDirectMessage(communityId, feedElementId, directMessage)`

Update the members of a direct message.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.DirectMessageCapability updateDirectMessage(String communityId, String feedElementId, ConnectApi.DirectMessageCapabilityInput directMessage)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _directMessage_

    - : Type: [`ConnectApi.DirectMessageCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-direct-message-capability.md#connectapidirectmessagecapabilityinput)

      A `ConnectApi.DirectMessageCapabilityInput` body that includes the members to add and remove.

#### Return Value

Type: [`ConnectApi.DirectMessageCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-direct-message-capability.md#connectapidirectmessagecapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updateFeedElement(communityId, feedElementId, feedElement)`

Edit a feed element.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement updateFeedElement(String communityId, String feedElementId, ConnectApi.FeedElementInput feedElement)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element to be edited. Feed items are the only type of feed element that can be edited.

- _feedElement_

    - : Type: [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md#connectapifeedelementinput)

      Information about the feed item to be edited.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md#connectapifeedelement)

If the feed element doesn’t support the `edit` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example for Editing a Feed Post


```apex
String communityId = Network.getNetworkId();

// Get the last feed item created by the context user.
List<FeedItem> feedItems = [SELECT Id FROM FeedItem WHERE CreatedById = :UserInfo.getUserId() ORDER BY CreatedDate DESC];
if (feedItems.isEmpty()) {
    // Return null within anonymous apex.
    return null;
}
String feedElementId = feedItems[0].id;

ConnectApi.FeedEntityIsEditable isEditable = ConnectApi.ChatterFeeds.isFeedElementEditableByMe(communityId, feedElementId);

if (isEditable.isEditableByMe == true){
    ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
    ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
    ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

    messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

    textSegmentInput.text = 'This is my edited post.';
    messageBodyInput.messageSegments.add(textSegmentInput);

    feedItemInput.body = messageBodyInput;

    ConnectApi.FeedElement editedFeedElement = ConnectApi.ChatterFeeds.updateFeedElement(communityId, feedElementId, feedItemInput);
}
```

#### Example for Editing a Question Title and Post


```apex
String communityId = Network.getNetworkId();

// Get the last feed item created by the context user.
List<FeedItem> feedItems = [SELECT Id FROM FeedItem WHERE CreatedById = :UserInfo.getUserId() ORDER BY CreatedDate DESC];
if (feedItems.isEmpty()) {
    // Return null within anonymous apex.
    return null;
}
String feedElementId = feedItems[0].id;

ConnectApi.FeedEntityIsEditable isEditable = ConnectApi.ChatterFeeds.isFeedElementEditableByMe(communityId, feedElementId);

if (isEditable.isEditableByMe == true){

    ConnectApi.FeedItemInput feedItemInput = new ConnectApi.FeedItemInput();
    ConnectApi.FeedElementCapabilitiesInput feedElementCapabilitiesInput = new ConnectApi.FeedElementCapabilitiesInput();
    ConnectApi.QuestionAndAnswersCapabilityInput questionAndAnswersCapabilityInput = new ConnectApi.QuestionAndAnswersCapabilityInput();
    ConnectApi.MessageBodyInput messageBodyInput = new ConnectApi.MessageBodyInput();
    ConnectApi.TextSegmentInput textSegmentInput = new ConnectApi.TextSegmentInput();

    messageBodyInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

    textSegmentInput.text = 'This is my edited question.';
    messageBodyInput.messageSegments.add(textSegmentInput);

    feedItemInput.body = messageBodyInput;
    feedItemInput.capabilities = feedElementCapabilitiesInput;

    feedElementCapabilitiesInput.questionAndAnswers = questionAndAnswersCapabilityInput;
    questionAndAnswersCapabilityInput.questionTitle = 'Where is my edited question?';

    ConnectApi.FeedElement editedFeedElement = ConnectApi.ChatterFeeds.updateFeedElement(communityId, feedElementId, feedItemInput);
}
```

### `updateFeedElementBookmarks(communityId, feedElementId, bookmarks)`

Bookmark a feed element or remove a bookmark from a feed element using an input class.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BookmarksCapability updateFeedElementBookmarks(String communityId, String feedElementId, ConnectApi.BookmarksCapabilityInput bookmarks)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _bookmarks_

    - : Type: [`ConnectApi.BookmarksCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-bookmarks-capability.md#connectapibookmarkscapabilityinput)

      Information about a bookmark.

#### Return Value

Type: [ConnectApi.BookmarksCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-bookmarks-capability.md#connectapibookmarkscapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updateFeedElementBookmarks(communityId, feedElementId, isBookmarkedByCurrentUser)`

Bookmark a feed element or remove a bookmark from a feed element.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BookmarksCapability updateFeedElementBookmarks(String communityId, String feedElementId, Boolean isBookmarkedByCurrentUser)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _isBookmarkedByCurrentUser_

    - : Type: Boolean

      Specify whether to bookmark the feed element (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.BookmarksCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-bookmarks-capability.md#connectapibookmarkscapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
ConnectApi.BookmarksCapability bookmark = ConnectApi.ChatterFeeds.updateFeedElementBookmarks(null, '0D5D0000000KuGh', true);
```

### `updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, readBy)`

Mark multiple feed elements as read by the context user at the same time using an input class.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] updateFeedElementReadByCapabilityBatch(String communityId, List<String> feedElementIds, ConnectApi.ReadByCapabilityInput readBy)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Up to 500 feed element IDs to mark as read.

- _readBy_

    - : Type: [`ConnectApi.ReadByCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-read-by-capability.md#connectapireadbycapabilityinput)

      A `ConnectApi.ReadByCapabilityInput` body indicating to mark the feed elements as read.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

The returned objects correspond to each of the input objects and are returned in the same order as the input objects.

The method call fails only if an error occurs that affects the entire operation (such as a parsing failure). If an individual object causes an error, the error is embedded within the `ConnectApi.BatchResult` list.

### `updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, isReadByMe)`

Mark multiple feed elements as read by the context user at the same time.

#### API Version

40.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] updateFeedElementReadByCapabilityBatch(String communityId, List<String> feedElementIds, Boolean isReadByMe)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Up to 500 feed element IDs to mark as read.

- _isReadByMe_

    - : Type: Boolean

      Specifies to mark the feed element as read (`true`) for the context user.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updateLikeForComment(communityId, commentId, isLikedByCurrentUser)`

Like or unlike a comment.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage updateLikeForComment(String communityId, String commentId, Boolean isLikedByCurrentUser)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _commentId_

    - : Type: String

      ID of the comment.

- _isLikedByCurrentUser_

    - : Type: Boolean

      Specifies if the context user likes (`true`) or unlikes (`false`) the comment.

#### Return Value

Type: [`ConnectApi.ChatterLikePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md#connectapichatterlikepage)

### `updateLikeForFeedElement(communityId, feedElementId, isLikedByCurrentUser)`

Like or unlike a feed element.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage updateLikeForFeedElement(String communityId, String feedElementId, Boolean isLikedByCurrentUser)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _isLikedByCurrentUser_

    - : Type: Boolean

      Specifies if the context user likes (`true`) or unlikes (`false`) the feed element.

#### Return Value

Type: [`ConnectApi.ChatterLikePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md#connectapichatterlikepage)

If the feed element doesn’t support the `ChatterLikes` capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updatePinnedFeedElements(communityId, feedType, subjectId, pin)`

Pin or unpin feed elements to a group or topic feed.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.PinCapability updatePinnedFeedElements(String communityId, ConnectApi.FeedType feedType, String subjectId, ConnectApi.PinCapabilityInput pin)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      The type of feed. Valid values are `Record` and `Topics`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ must be a group ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID.

- _pin_

    - : Type: [`ConnectApi.PinCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-pin-capability.md#connectapipincapabilityinput)

      A `ConnectApi.PinCapabilityInput` object indicating the feed element to pin or unpin.

#### Return Value

Type: [`ConnectApi.PinCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pin-capability.md#connectapipincapability)

If the feed doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

### `updateStream(communityId, streamId, streamInput)`

Update a Chatter feed stream.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterStream updateStream(String communityId, String streamId, ConnectApi.ChatterStreamInput streamInput)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _streamId_

    - : Type: String

      ID of the Chatter feed stream.

- _streamInput_

    - : Type: [`ConnectApi.ChatterStreamInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-stream.md#connectapichatterstreaminput)

      A `ConnectApi.ChatterStreamInput` object.

#### Return Value

Type: [`ConnectApi.ChatterStream`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream.md#connectapichatterstream)

### `voteOnFeedElementPoll(communityId, feedElementId, myChoiceId)`

Vote on a poll or change your vote on a poll.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.PollCapability voteOnFeedElementPoll(String communityId, String feedElementId, String myChoiceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _myChoiceId_

    - : Type: String

      ID of the poll item you’re voting for. The key prefix for poll items is 09A.

#### Return Value

Type: [`ConnectApi.PollCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-poll-capability.md#connectapipollcapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
ConnectApi.PollCapability poll = ConnectApi.ChatterFeeds.voteOnFeedElementPoll(null, '0D5D0000000XZaUKAW', '09AD000000000TKMAY');

```

## ChatterFeeds Test Methods

These test methods are for `ChatterFeeds`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed, result)](#settestgetfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, result)](#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-result)**  


    a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, result)](#settestgetfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, result)](#settestgetfeedelementsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the `getFeedElementsFromFilterFeedUpdatedSince` method is called in a test context.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter, result)](#settestgetfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRelatedPosts(communityId, feedElementId, filter, maxResults, result)](#settestgetrelatedpostscommunityid-feedelementid-filter-maxresults-result)**  


    Register a `ConnectApi.RelatedFeedPosts` object to be returned when the matching `ConnectApi.getRelatedPosts(communityId, feedElementId, filter, maxResults)` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetTopUnansweredQuestions(communityId, result) (Pilot)](#settestgettopunansweredquestionscommunityid-result-pilot)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetTopUnansweredQuestions(communityId, filter, result) (Pilot)](#settestgettopunansweredquestionscommunityid-filter-result-pilot)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetTopUnansweredQuestions(communityId, pageSize, result) (Pilot)](#settestgettopunansweredquestionscommunityid-pagesize-result-pilot)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestGetTopUnansweredQuestions(communityId, filter, pageSize, result) (Pilot)](#settestgettopunansweredquestionscommunityid-filter-pagesize-result-pilot)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, result)](#settestsearchfeedelementscommunityid-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, sortParam, result)](#settestsearchfeedelementscommunityid-q-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, threadedCommentsCollapsed, result)](#settestsearchfeedelementscommunityid-q-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, pageParam, pageSize, result)](#settestsearchfeedelementscommunityid-q-pageparam-pagesize-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, pageParam, pageSize, sortParam, result)](#settestsearchfeedelementscommunityid-q-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed, result)](#settestsearchfeedelementscommunityid-q-pageparam-pagesize-threadedcommentscollapsed-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)](#settestsearchfeedelementscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `searchFeedElementsInFeed` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-filter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter, result)](#settestsearchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-customfilter-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q, result)](#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchStreams(communityId, q, result)](#settestsearchstreamscommunityid-q-result)**  


    Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStream(communityId, q)` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchStreams(communityId, q, sortParam, result)](#settestsearchstreamscommunityid-q-sortparam-result)**  


    Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStream(communityId, q, sortParam)` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchStreams(communityId, q, pageParam, pageSize, result)](#settestsearchstreamscommunityid-q-pageparam-pagesize-result)**  


    Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchStreams(communityId, q, pageParam, pageSize, sortParam, result)](#settestsearchstreamscommunityid-q-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize, sortParam)` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope, result)](#settestsearchstreamscommunityid-q-pageparam-pagesize-sortparam-globalscope-result)**  


    Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope)` method is called in a test context. Use the method with the same parameters or you receive an exception.


### `setTestGetFeedElementsFromFeed(communityId, feedType, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The only valid value for this parameter is `Company`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

32.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

44.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)
-   [getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      The feed type.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

35.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out. Currently, feed elements scoped to sites have a User or a Group parent record. However, other parent record types could be scoped to sites in the future.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

44.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out. Currently, feed elements scoped to sites have a User or a Group parent record. However, other parent record types could be scoped to sites in the future.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)
-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, filter, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-filter-threadedcommentscollapsed)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

32.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

44.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedFilter filter, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, filter, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-filter-threadedcommentscollapsed)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsFromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getFeedElementsFromFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

44.0

#### Signature

`public static Void setTestGetFeedElementsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, String customFilter, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_threadedCommentsCollapsed_**

Type: Boolean

Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)
-   [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, showInternalOnly, customFilter, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam-showinternalonly-customfilter-threadedcommentscollapsed)

### `setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, result)`

a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `getFeedElements​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the `getFeedElementsFromFilterFeedUpdatedSince` method is called in a test context.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsFromFilterFeedUpdatedSince(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

32.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

One of these values:

-   `Files`
-   `Groups`
-   `News`
-   `People`
-   `Record`

**_subjectId_**

Type: String

If _feedType_ is `ConnectApi.Record`, _subjectId_ can be any record ID, including a group ID. Otherwise, it must be the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

35.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out. Currently, feed elements scoped to sites have a User or a Group parent record. However, other parent record types could be scoped to sites in the future.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token defining the modification timestamp of the feed and the sort order.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

32.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElementsUpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFeedElementsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, Integer elementsPerBundle, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedElementPage` response body.

The _updatedSince_ parameter doesn’t return feed elements that are created in the same second as the call.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince, showInternalOnly, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince-showinternalonly-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRelatedPosts(communityId, feedElementId, filter, maxResults, result)`

Register a `ConnectApi.RelatedFeedPosts` object to be returned when the matching `ConnectApi.getRelatedPosts(communityId, feedElementId, filter, maxResults)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

37.0

#### Signature

`public static Void setTestGetRelatedPosts(String communityId, String feedElementId, ConnectApi.RelatedFeedPostType filter, Integer maxResults, ConnectApi.RelatedFeedPosts result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedElementId_**

Type: String

ID of the feed element. The feed element must be a question.

**_filter_**

Type: [`ConnectApi.RelatedFeedPostType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirelatedfeedposttype)

Specifies the type of related feed post. Values are:

-   `Answered`—Related questions that have at least one answer.
-   `BestAnswer`—Related questions that have a best answer.
-   `Generic`—All types of related questions, including answered, with a best answer, and unanswered.
-   `Unanswered`—Related questions that don’t have answers.

`Generic` is the default value.

**_maxResults_**

Type: Integer

The maximum number of results to return. You can return up to 25 results; 5 is the default.

**_result_**

Type: [`ConnectApi.RelatedFeedPosts`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-abstract-related-feed-post-collection.md#connectapirelatedfeedposts)

Object containing test data.

In version 37.0 and later, related feed posts are questions.

#### Return Value

Type: Void

### `setTestGetTopUnansweredQuestions(communityId, result)` (Pilot)

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

42.0

#### Signature

`public static Void setTestGetTopUnansweredQuestions(String communityId, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopUnansweredQuestions(communityId) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#gettopunansweredquestionscommunityid-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopUnansweredQuestions(communityId, filter, result)` (Pilot)

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

42.0

#### Signature

`public static Void setTestGetTopUnansweredQuestions(String communityId, ConnectApi.TopUnansweredQuestionsFilterType filter, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _filter_

    - : Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

      Specifies the filter for the feed. `UnansweredQuestionsWithCandidate​Answers` is the only valid value.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopUnansweredQuestions(communityId, filter) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#gettopunansweredquestionscommunityid-filter-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopUnansweredQuestions(communityId, pageSize, result)` (Pilot)

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

42.0

#### Signature

`public static Void setTestGetTopUnansweredQuestions(String communityId, Integer pageSize, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 0 through 10. If you pass in `null`, the default size is 5.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopUnansweredQuestions(communityId, pageSize) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#gettopunansweredquestionscommunityid-pagesize-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopUnansweredQuestions(communityId, filter, pageSize, result)` (Pilot)

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.getTopUnansweredQuestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

**note:** We provided top-five unanswered questions to selected customers through a pilot program that required agreement to specific terms and conditions. This pilot program is closed and not accepting new participants.

42.0

#### Signature

`public static Void setTestGetTopUnansweredQuestions(String communityId, ConnectApi.FeedFilter filter, Integer pageSize, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID of the Experience Cloud site.

- _filter_

    - : Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

      Specifies the filter for the feed. `UnansweredQuestionsWithCandidate​Answers` is the only valid value.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 0 through 10. If you pass in `null`, the default size is 5.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopUnansweredQuestions(communityId, filter, pageSize) (Pilot)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#gettopunansweredquestionscommunityid-filter-pagesize-pilot)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

44.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-threadedcommentscollapsed)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, pageParam, pageSize, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.D

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

44.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, String pageParam, Integer pageSize, Boolean threadedCommentsCollapsed, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _threadedCommentsCollapsed_

    - : Type: Boolean

      Specifies whether to return threaded comments in a collapsed style (`true`) or not (`false`). If you pass in `null`, the default is `false`.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, pageParam, pageSize, threadedCommentsCollapsed)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-pageparam-pagesize-threadedcommentscollapsed)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElements` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElements(String communityId, String q, Integer recentCommentCount, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String q, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

32.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

The type of feed. The only valid value is `Home`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Specifies the feed filters.

-   `AllQuestions`—Feed elements that are questions.
-   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
-   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
-   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
-   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
-   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
-   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
-   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
-   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String q, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If feed type is `UserProfile`, _subjectId_ can be any user ID. If _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Order of feed items in the feed.

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Search term. Searches keywords in the user or group name. A minimum of one character is required. This parameter doesn’t support wildcards. This parameter is required.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, `Streams`, and `Topics`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `searchFeedElementsInFeed` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

35.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.UserProfile`.

**_subjectId_**

Type: String

ID of any user. To specify the context user, use the user ID or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

The amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

One or more keywords to search for in the feed elements visible to the context user. The search string can contain wildcards and must contain at least two characters that aren’t wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

Value must be `ConnectApi.FeedFilter.CommunityScoped`. Filters the feed to include only feed elements that are scoped to Experience Cloud sites. Feed elements that are always visible in all sites are filtered out. Currently, feed elements scoped to sites have a User or a Group parent record. However, other parent record types could be scoped to sites in the future.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

The amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

One or more keywords to search for in the feed elements visible to the context user. The search string can contain wildcards and must contain at least two characters that aren’t wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_customFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md#connectapifeedelementpage)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

32.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, ConnectApi.FeedFilter filter, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Value must be `ConnectApi.FeedType.Record`.

- _subjectId_

    - : Type: String

      Any record ID, including a group ID.

- _recentCommentCount_

    - : Type: Integer

      Maximum number of comments to return with each feed element. The default value is 3.

- _density_

    - : Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

      Specify the amount of content in a feed.

      -   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
      -   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

      Values are:

      -   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
      -   `CreatedDateDesc`—Sorts by most recent creation date.
      -   `LastModifiedDateDesc`—Sorts by most recent activity.
      -   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
      -   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

      If you pass in `null`, the default value `CreatedDateDesc` is used.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _showInternalOnly_

    - : Type: Boolean

      Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

- _filter_

    - : Type: [`ConnectApi.​FeedFilter`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedfilter)

      Specifies the feed filters.

      -   `AllQuestions`—Feed elements that are questions.
      -   `AuthoredBy`—Feed elements authored by the user profile owner. This value is valid only for the `UserProfile` feed.
      -   `CommunityScoped`—Feed elements that are scoped to Experience Cloud sites. Currently, these feed elements have a User or a Group parent record. However, other parent record types could be scoped to sites in the future. Feed elements that are always visible in all sites are filtered out. This value is valid only for the `UserProfile` feed.
      -   `QuestionsWithCandidateAnswers`—Feed elements that are questions that have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
      -   `QuestionsWithCandidateAnswers​ReviewedPublished`—Feed elements that are questions that have candidate answers that have been reviewed or published. This value is valid only for users with the Access Einstein-Generated Answers permission.
      -   `Read`—Feed elements that are older than 30 days or are marked as read for the context user. Includes existing feed elements when the context user joined the group. This value is valid only for the `Record` feed of a group.
      -   `SolvedQuestions`—Feed elements that are questions and that have a best answer.
      -   `UnansweredQuestions`—Feed elements that are questions and that don’t have any answers.
      -   `UnansweredQuestionsWithCandidate​Answers`—Feed elements that are questions that don’t have answers but have candidate answers associated with them. This value is valid only for users with the Access Einstein-Generated Answers permission.
      -   `Unread`—Feed elements that are created in the past 30 days and aren’t marked as read for the context user. This value is valid only for the `Record` feed of a group.
      -   `UnsolvedQuestions`—Feed elements that are questions and that don’t have a best answer.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchFeedElementsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, String customFilter, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

The ID of a case.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed elements from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_cusotmFilter_**

Type: String

Custom filter that applies only to the case feed. See [customFeedFilter](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_customfeedfilter.htm) in the *Metadata API Developer Guide* for supported values.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, customFilter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-customfilter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, String q, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when the matching `ConnectApi.searchFeedElementsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

31.0

#### Signature

`public static Void setTestSearchFeedElementsInFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchStreams(communityId, q, result)`

Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStream(communityId, q)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchStreams(String communityId, String q, ConnectApi.ChatterStreamPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchStreams(communityId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchstreamscommunityid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchStreams(communityId, q, sortParam, result)`

Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStream(communityId, q, sortParam)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchStreams(String communityId, String q, ConnectApi.SortOrder sortParam, ConnectApi.ChatterStreamPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

- _result_

    - : Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchStreams(communityId, q, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchstreamscommunityid-q-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchStreams(communityId, q, pageParam, pageSize, result)`

Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchStreams(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.ChatterStreamPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _result_

    - : Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchStreams(communityId, q, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchstreamscommunityid-q-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchStreams(communityId, q, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize, sortParam)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestSearchStreams(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam, ConnectApi.ChatterStreamPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

- _result_

    - : Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchStreams(communityId, q, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchstreamscommunityid-q-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope, result)`

Register a `ConnectApi.ChatterStreamPage` object to be returned when the matching `ConnectApi.searchStreams(communityId, q, pageParam, pageSize, sortParam, globalScope)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

41.0

#### Signature

`public static Void setTestSearchStreams(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.SortOrder sortParam, Boolean globalScope, ConnectApi.ChatterStreamPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 to 250. The default size is 25.

- _sortParam_

    - : Type: [`ConnectApi.SortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisortorder)

      Specifies the sort order. Values are:

      -   `Ascending`—Items are in ascending alphabetical order (A-Z).
      -   `Descending`—Items are in descending alphabetical order (Z-A).
      -   `MostRecentlyViewed`—Items are in descending chronological order by view. This sort order is valid only for Chatter feed streams.

      If not specified, default value is `Ascending`.

- _globalScope_

    - : Type: Boolean

      Specifies whether to get streams from all the context user’s Experience Cloud sites, regardless of the _communityId_ value.

- _result_

    - : Type: [`ConnectApi.ChatterStreamPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-stream-collection.md#connectapichatterstreampage)

      Object containing test data.

#### Return Value

Type: Void

## Retired ChatterFeeds Methods

These methods for `ChatterFeeds` are retired.

-   **[deleteFeedItem(communityId, feedItemId)](#deletefeeditemcommunityid-feeditemid)**  


    Delete a feed item.

-   **[getCommentsForFeedItem(communityId, feedItemId)](#getcommentsforfeeditemcommunityid-feeditemid)**  


    Get comments for a feed item.

-   **[getCommentsForFeedItem(communityId, feedItemId, pageParam, pageSize)](#getcommentsforfeeditemcommunityid-feeditemid-pageparam-pagesize)**  


    Get a page of comments for a feed item.

-   **[getFeedItem(communityId, feedItemId)](#getfeeditemcommunityid-feeditemid)**  


    Get a feed item.

-   **[getFeedItemBatch(communityId, feedItemIds)](#getfeeditembatchcommunityid-feeditemids)**  


    Get a list of feed items.

-   **[getFeedItemsFromFeed(communityId, feedType)](#getfeeditemsfromfeedcommunityid-feedtype)**  


    Get feed items from the `Company`, `Home`, and `Moderation` feeds.

-   **[getFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)](#getfeeditemsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds.

-   **[getFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeeditemsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds. Each feed item contains no more than the specified number of comments.

-   **[getFeedItemsFromFeed(communityId, feedType, subjectId)](#getfeeditemsfromfeedcommunityid-feedtype-subjectid)**  


    Get feed items from a feed for a user or record.

-   **[getFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)](#getfeeditemsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from a feed for a user or record.

-   **[getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from a feed for a user or record. Each feed item includes no more than the specified number of comments.

-   **[getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)](#getfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly)**  


    Get a page of sorted feed items from a record feed for a user or record. Each feed item includes no more than the specified number of comments. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

-   **[getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix)](#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix)**  


    Get feed items from a feed filtered by a key prefix for a user.

-   **[getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)](#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from a feed filtered by a key prefix for a user.

-   **[getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items from a feed filtered by a key prefix for a user. Each feed item contains no more than the specified number of comments.

-   **[getFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeeditemsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed items from a feed filtered by a key prefix for a user. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter.

-   **[getFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeeditemsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed items from the `Company`, `Home`, and `Moderation` feeds. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Each feed item contains no more than the specified number of comments.

-   **[getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince)**  


    Get a page of feed items from the `Files`, `Groups`, `News`, `People`, and `Record` feeds. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Each feed item contains no more than the specified number of comments.

-   **[getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)](#getfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly)**  


    Get a page of feed items from a record feed. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

-   **[getFeedPoll(communityId, feedItemId)](#getfeedpollcommunityid-feeditemid)**  


    Get the poll associated with a feed item.

-   **[getLikesForFeedItem(communityId, feedItemId)](#getlikesforfeeditemcommunityid-feeditemid)**  


    Get likes for a feed item.

-   **[getLikesForFeedItem(communityId, feedItemId, pageParam, pageSize)](#getlikesforfeeditemcommunityid-feeditemid-pageparam-pagesize)**  


    Get a page of likes for a feed item.

-   **[likeFeedItem(communityId, feedItemId)](#likefeeditemcommunityid-feeditemid)**  


    Like a feed item for the context user.

-   **[postComment(communityId, feedItemId, text)](#postcommentcommunityid-feeditemid-text)**  


    Post a plain-text comment to a feed item.

-   **[postComment(communityId, feedItemId, comment, feedItemFileUpload)](#postcommentcommunityid-feeditemid-comment-feeditemfileupload)**  


    Post a rich-text comment to a feed item. Use this method to include mentions and to attach a file to a comment.

-   **[postFeedElement(communityId, feedElement, feedElementFileUpload)](#postfeedelementcommunityid-feedelement-feedelementfileupload)**  


    Post a rich-text feed element. Include mentions and hashtag topics, attach a file to a feed element, and associate action link groups with a feed element. You can also use this method to share a feed element and add a comment.

-   **[postFeedItem(communityId, feedType, subjectId, text)](#postfeeditemcommunityid-feedtype-subjectid-text)**  


    Post a plain-text feed item.

-   **[postFeedItem(communityId, feedType, subjectId, feedItemInput, feedItemFileUpload)](#postfeeditemcommunityid-feedtype-subjectid-feediteminput-feeditemfileupload)**  


    Post a rich-text feed item to a feed. Use this method to include mentions and hashtag topics and to attach a file to a feed item. You can also use this method to share a feed item and add a comment.

-   **[searchFeedItems(communityId, q)](#searchfeeditemscommunityid-q)**  


    Get the feed items that match the search criteria.

-   **[searchFeedItems(communityId, q, sortParam)](#searchfeeditemscommunityid-q-sortparam)**  


    Get the sorted feed items that match the search criteria.

-   **[searchFeedItems(communityId, q, pageParam, pageSize)](#searchfeeditemscommunityid-q-pageparam-pagesize)**  


    Get a page of feed items that match the search criteria.

-   **[searchFeedItems(communityId, q, pageParam, pageSize, sortParam)](#searchfeeditemscommunityid-q-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items that match the search criteria.

-   **[searchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)](#searchfeeditemscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items that match the search criteria.

-   **[searchFeedItemsInFeed(communityId, feedType, q)](#searchfeeditemsinfeedcommunityid-feedtype-q)**  


    Get the feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria.

-   **[searchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria.

-   **[searchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria. Each feed item includes no more than the specified number of comments.

-   **[searchFeedItemsInFeed(communityId, feedType, subjectId, q)](#searchfeeditemsinfeedcommunityid-feedtype-subjectid-q)**  


    Get the feed items from a feed that match the search criteria.

-   **[searchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items from a feed for a user or record that match the search criteria.

-   **[searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items from a feed that match the search criteria. Each feed item includes no more than the specified number of comments.

-   **[searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)](#searchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly)**  


    Get a page of sorted feed items from a feed for a user or record that match the search criteria. Each feed item includes no more than the specified number of comments. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

-   **[searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q)](#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-q)**  


    Get the feed items that match the search criteria from a feed filtered by a key prefix for a user.

-   **[searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items that match the search criteria from a feed filtered by a key prefix for a user.

-   **[searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q)**  


    Get a page of sorted feed items that match the search criteria from a feed filtered by a key prefix for a user. Each feed item includes no more than the specified number of comments.

-   **[shareFeedElement(communityId, subjectId, feedElementType, originalFeedElementId)](#sharefeedelementcommunityid-subjectid-feedelementtype-originalfeedelementid)**  


    Share the _originalFeedElementId_ as the context user.

-   **[shareFeedItem(communityId, feedType, subjectId, originalFeedItemId)](#sharefeeditemcommunityid-feedtype-subjectid-originalfeeditemid)**  


    Share the _originalFeedItemId_ to the feed specified by the _feedType_.

-   **[updateBookmark(communityId, feedItemId, isBookmarkedByCurrentUser)](#updatebookmarkcommunityid-feeditemid-isbookmarkedbycurrentuser)**  


    Bookmark a feed item or remove a bookmark from a feed item.

-   **[voteOnFeedPoll(communityId, feedItemId, myChoiceId)](#voteonfeedpollcommunityid-feeditemid-mychoiceid)**  


    Vote or change your vote on a feed poll.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)](#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, result)](#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, result)](#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, updatedSince, result)](#settestgetfeeditemsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-updatedsince-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the `getFeedItemsFromFilterFeedUpdatedSince` method is called in a test context.

-   **[setTestGetFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, ConnectApi.FeedItemPage, results)](#settestgetfeeditemsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-connectapifeeditempage-results)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](#settestgetfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](#settestgetfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestSearchFeedItems(communityId, q, result)](#settestsearchfeeditemscommunityid-q-result)**  


    Register a test feed item page to be returned when `searchFeedItems(communityId, q)` is called during a test.

-   **[setTestSearchFeedItems(communityId, q, sortParam, result)](#settestsearchfeeditemscommunityid-q-sortparam-result)**  


    Register a test feed item page to be returned when `searchFeedItems(String, String, ConnectApi.FeedSortOrder)` is called during a test.

-   **[setTestSearchFeedItems(communityId, q, pageParam, pageSize, result)](#settestsearchfeeditemscommunityid-q-pageparam-pagesize-result)**  


    Register a test feed item page to be returned when `searchFeedItems(String, String, String, Integer)` is called during a test.

-   **[setTestSearchFeedItems(communityId, q, pageParam, pageSize, sortParam, result)](#settestsearchfeeditemscommunityid-q-pageparam-pagesize-sortparam-result)**  


    Register a test feed item page to be returned when `searchFeedItems(String, String, String, Integer, ConnectApi.FeedSortOrder)` is called during a test.

-   **[setTestSearchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)](#settestsearchfeeditemscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam-result)**  


    Register a test feed item page to be returned when `searchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)` is called during a test.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)](#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q, result)](#settestsearchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfilterfeedcommunityid-feedtype-subjectid-keyprefix-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](#settestsearchfeeditemsinfilterfeedcommunityid-feedtype-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.


### `deleteFeedItem(communityId, feedItemId)`

Delete a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [deleteFeedElement(communityId, feedElementId)](#deletefeedelementcommunityid-feedelementid).

#### Requires Chatter

Yes

#### Signature

`public static Void deleteFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: Void

### `getCommentsForFeedItem(communityId, feedItemId)`

Get comments for a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getCommentsForFeedElement(communityId, feedElementId)](#getcommentsforfeedelementcommunityid-feedelementid).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.​Comment​​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md)

### `getCommentsForFeedItem(communityId, feedItemId, pageParam, pageSize)`

Get a page of comments for a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getCommentsForFeedElement(communityId, feedElementId, pageParam, pageSize)](#getcommentsforfeedelementcommunityid-feedelementid-pageparam-pagesize).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommentPage getCommentsForFeedItem(String communityId, String feedItemId, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Comment​​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment-page.md)

### `getFeedItem(communityId, feedItemId)`

Get a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElement(communityId, feedElementId)](#getfeedelementcommunityid-feedelementid).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItem getFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item.md)

**note:** Triggers on FeedItem objects run before their attachment and capabilities information is saved, which means that `ConnectApi.FeedItem.attachment` information and `ConnectApi.FeedElement.capabilities` information may not be available in the trigger.

### `getFeedItemBatch(communityId, feedItemIds)`

Get a list of feed items.

#### API Version

31.0–31.0

**important:** In version 32.0 and later, use [getFeedElementBatch(communityId, feedElementIds)](#getfeedelementbatchcommunityid-feedelementids).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getFeedItemBatch(String communityId, List<String> feedItemIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 500 feed item IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.FeedItem` object and errors for feed items that didn’t load.

#### Example


```apex
// Create a list of feed items.
ConnectApi.FeedItemPage feedItemPage = ConnectApi.ChatterFeeds.getFeedItemsFromFeed(null, ConnectApi.FeedType.Company);
System.debug(feedItemPage);

// Create a list of feed item IDs.
List<String> feedItemIds = new List<String>();
for (ConnectApi.FeedItem aFeedItem : feedItemPage.items){
    feedItemIds.add(aFeedItem.id); 
}

// Get info about the feed items in the list.
ConnectApi.BatchResult[] batchResults = ConnectApi.ChatterFeeds.getFeedItemBatch(null, feedItemIds);
    
for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print the header for each feed item.
        ConnectApi.FeedItem aFeedItem;
        if(batchResult.getResult() instanceof ConnectApi.FeedItem) {
           aFeedItem = (ConnectApi.FeedItem) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(aFeedItem.header.text);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

### `getFeedItemsFromFeed(communityId, feedType)`

Get feed items from the `Company`, `Home`, and `Moderation` feeds.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType)](#getfeedelementsfromfeedcommunityid-feedtype).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds. Each feed item contains no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, subjectId)`

Get feed items from a feed for a user or record.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, subjectId)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from a feed for a user or record.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from a feed for a user or record. Each feed item includes no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)`

Get a page of sorted feed items from a record feed for a user or record. Each feed item includes no more than the specified number of comments. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)](#getfeedelementsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix)`

Get feed items from a feed filtered by a key prefix for a user.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from a feed filtered by a key prefix for a user.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam)`

Get a page of sorted feed items from a feed filtered by a key prefix for a user. Each feed item contains no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, sortParam)](#getfeedelementsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-sortparam).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, updatedSince)`

Get a page of feed items from a feed filtered by a key prefix for a user. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, elementsPerBundle, density, pageParam, pageSize, updatedSince)](#getfeedelementsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-elementsperbundle-density-pageparam-pagesize-updatedsince).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsFromFilterFeedUpdatedSince(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

Opaque token containing information about the last modified date of the feed. Do not construct this token. To retrieve this token, call `getFeedItemsFromFilterFeed` and take the value from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

This method returns only feed items that have been updated since the time specified in the _updatedSince_ argument. A feed item is considered to be updated if it was created since the last feed request, or if `sort=LastModifiedDateDesc` and a comment was added to the feed item since the last feed request. Adding likes and topics doesn’t update a feed item.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, updatedSince, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-updatedsince-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)`

Get a page of feed items from the `Company`, `Home`, and `Moderation` feeds. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Each feed item contains no more than the specified number of comments.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeedelementsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

This method returns only feed items that have been updated since the time specified in the _updatedSince_ argument. A feed item is considered to be updated if it was created since the last feed request, or if `sort=LastModifiedDateDesc` and a comment was added to the feed item since the last feed request. Adding likes and topics doesn’t update a feed item.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets the feed items in the company feed and grabs the `updatesToken` property from the returned object. It then passes the value of `updatesToken` to the `getFeedItemsUpdatedSince` method to get the feed items updated since the first call:


```apex
// Get the feed items in the company feed and return the updatesToken
String communityId = null;

// Get the feed and extract the update token
ConnectApi.FeedItemPage page = ConnectApi.ChatterFeeds.getFeedItemsFromFeed(communityId, ConnectApi.FeedType.Company); 

// page.updatesToken is opaque and has a value like '2:1384549034000'

// Get the feed items that changed since the provided updatesToken
ConnectApi.FeedItemPage feedItems= ConnectApi.ChatterFeeds.getFeedItemsUpdatedSince
  (communityId, ConnectApi.FeedType.Company, 1, ConnectApi.FeedDensity.AllUpdates, null, 1, page.updatesToken);
```

**See Also**  


-   [setTestGetFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, ConnectApi.FeedItemPage, results)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince-connectapifeeditempage-results)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)`

Get a page of feed items from the `Files`, `Groups`, `News`, `People`, and `Record` feeds. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Each feed item contains no more than the specified number of comments.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

One of these values:

-   `Files`
-   `Groups`
-   `News`
-   `People`
-   `Record`

**_subjectId_**

Type: String

If _feedType_ is `ConnectApi.Record`, _subjectId_ can be any record ID, including a group ID. Otherwise, it must be the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

This method returns only feed items that have been updated since the time specified in the _updatedSince_ argument. A feed item is considered to be updated if it was created since the last feed request, or if `sort=LastModifiedDateDesc` and a comment was added to the feed item since the last feed request. Adding likes and topics doesn’t update a feed item.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets the feed items in the news feed and grabs the `updatesToken` property from the returned object. It then passes the value of `updatesToken` to the `getFeedItemsUpdatedSince` method to get the feed items updated since the first call:


```apex
// Get the feed items in the news feed and return the updatesToken
String communityId = null;
String subjectId = 'me';

// Get the feed and extract the update token
ConnectApi.FeedItemPage page = ConnectApi.ChatterFeeds.getFeedItemsFromFeed(communityId, ConnectApi.FeedType.News, subjectId); 

// page.updatesToken is opaque and has a value like '2:1384549034000'

// Get the feed items that changed since the provided updatesToken
ConnectApi.FeedItemPage feedItems= ConnectApi.ChatterFeeds.getFeedItemsUpdatedSince
  (communityId, ConnectApi.FeedType.News, subjectId, 1, ConnectApi.FeedDensity.AllUpdates, null, 1, page.updatesToken);
```

**See Also**  


-   [setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)`

Get a page of feed items from a record feed. Include only feed items that have been updated since the time specified in the _updatedSince_ parameter. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [getFeedElementsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)](#getfeedelementsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

This method returns only feed items that have been updated since the time specified in the _updatedSince_ argument. A feed item is considered to be updated if it was created since the last feed request, or if `sort=LastModifiedDateDesc` and a comment was added to the feed item since the last feed request. Adding likes and topics doesn’t update a feed item.

If _showInternalOnly_ is `true` and digital experiences is enabled, feed items from Experience Cloud sites are included. Otherwise, only feed items from the internal site are included.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets the feed items in the news feed and grabs the `updatesToken` property from the returned object. It then passes the value of `updatesToken` to the `getFeedItemsUpdatedSince` method to get the feed items updated since the first call:


```apex
// Get the feed items in the news feed and return the updatesToken
String communityId = null;
String subjectId = 'me';

// Get the feed and extract the update token
ConnectApi.FeedItemPage page = ConnectApi.ChatterFeeds.getFeedItemsFromFeed(communityId, ConnectApi.FeedType.News, subjectId); 

// page.updatesToken is opaque and has a value like '2:1384549034000'

// Get the feed items that changed since the provided updatesToken
ConnectApi.FeedItemPage feedItems= ConnectApi.ChatterFeeds.getFeedItemsUpdatedSince
  (communityId, ConnectApi.FeedType.News, subjectId, 1, ConnectApi.FeedDensity.AllUpdates, null, 1, page.updatesToken, true);
```

**See Also**  


-   [setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestgetfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedPoll(communityId, feedItemId)`

Get the poll associated with a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElementPoll(communityId, feedElementId)](#getfeedelementpollcommunityid-feedelementid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedPoll getFeedPoll(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.FeedPoll`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feedpoll.md)

**note:** Triggers on FeedItem objects run before their attachment and capabilities information is saved, which means that `ConnectApi.FeedItem.attachment` information and `ConnectApi.FeedElement.capabilities` information may not be available in the trigger.

### `getLikesForFeedItem(communityId, feedItemId)`

Get likes for a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getLikesForFeedElement(communityId, feedElementId)](#getlikesforfeedelementcommunityid-feedelementid).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.​Chatter​Like​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md)

### `getLikesForFeedItem(communityId, feedItemId, pageParam, pageSize)`

Get a page of likes for a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getLikesForFeedElement(communityId, feedElementId, pageParam, pageSize)](#getlikesforfeedelementcommunityid-feedelementid-pageparam-pagesize).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLikePage getLikesForFeedItem(String communityId, String feedItemId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​Chatter​Like​Page`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-like-page.md)

### `likeFeedItem(communityId, feedItemId)`

Like a feed item for the context user.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [likeFeedElement(communityId, feedElementId)](#likefeedelementcommunityid-feedelementid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterLike likeFeedItem(String communityId, String feedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

#### Return Value

Type: [`ConnectApi.​Chatter​Like`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-like.md)

If the context user already liked the feed item, this method is a non-operation and returns the existing like.

### `postComment(communityId, feedItemId, text)`

Post a plain-text comment to a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [postCommentToFeedElement(communityId, feedElementId, text)](#postcommenttofeedelementcommunityid-feedelementid-text).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment postComment(String communityId, String feedItemId, String text)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _text_

    - : Type: String

      The text of the comment. Mentions are downgraded to plain text. To include a mention that links to a user, call [`postComment(communityId, feedItemId, comment, feedItemFileUpload)`](#postcommentcommunityid-feeditemid-comment-feeditemfileupload) and pass the mention in a `ConnectApi.CommentInput` object.

#### Return Value

Type: [`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md)

#### Usage

If hashtags or links are detected in _text_, they’re included in the comment as hashtag and link segments. Mentions aren’t detected in _text_ and aren’t separated out of the text.

Feed items and comments can contain up to 10,000 characters.

### `postComment(communityId, feedItemId, comment, feedItemFileUpload)`

Post a rich-text comment to a feed item. Use this method to include mentions and to attach a file to a comment.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [postCommentToFeedElement(communityId, feedElementId, comment, feedElementFileUpload)](#postcommenttofeedelementcommunityid-feedelementid-comment-feedelementfileupload).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Comment postComment(String communityId, String feedItemId, ConnectApi.CommentInput comment, ConnectApi.BinaryInput feedItemFileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _comment_

    - : Type: [`ConnectApi.Comment​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-comment.md)

      In the `CommentInput` object, specify rich text, including @mentions. Optionally, in the `CommentInput.attachment` property, specify an existing file or a new file

- _feedItemFileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      If you specify a [`NewFileAttachmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-newfileatt.md) object in the `CommentInput.attachment` property, specify the new binary file to attach in this argument. Otherwise, do not specify a value.

#### Return Value

Type: [`ConnectApi.​Comment`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-comment.md)

#### Usage

Feed items and comments can contain up to 10,000 characters.

#### Sample: Posting a Comment with a New File Attachment

To post a comment and upload and attach a new file to the comment, create a `ConnectApi.CommentInput` object and a `ConnectApi.BinaryInput` object to pass to the `ConnectApi.ChatterFeeds.postComment` method.


```apex
String communityId = null;
String feedItemId = '0D5D0000000Kcd1';

ConnectApi.CommentInput input = new ConnectApi.CommentInput();
ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = 'Comment Text Body';

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();
messageInput.messageSegments.add(textSegment);

input.body = messageInput;

ConnectApi.NewFileAttachmentInput attachmentInput = new ConnectApi.NewFileAttachmentInput();
attachmentInput.description = 'The description of the file';
attachmentInput.title = 'contentFile.txt';
input.attachment = attachmentInput;

String fileContents = 'This is the content of the file.';
Blob fileBlob = Blob.valueOf(fileContents);
ConnectApi.BinaryInput binaryInput = new ConnectApi.BinaryInput(fileBlob, 'text/plain', 'contentFile.txt');

ConnectApi.Comment commentRep = ConnectApi.ChatterFeeds.postComment(communityId, feedItemId, input, binaryInput);
```

### `postFeedElement(communityId, feedElement, feedElementFileUpload)`

Post a rich-text feed element. Include mentions and hashtag topics, attach a file to a feed element, and associate action link groups with a feed element. You can also use this method to share a feed element and add a comment.

#### API Version

31.0–35.0

**important:** In version 36.0 and later, this method is no longer available because you can’t create a feed post and upload a binary file in the same call. Upload files to Salesforce first, and then use [`postFeedElement(communityId, feedElement)`](#postfeedelementcommunityid-feedelement) to create the feed post and attach the files.

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement postFeedElement(String communityId, ConnectApi.FeedElementInput feedElement, ConnectApi.BinaryInput feedElementFileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElement_

    - : Type: [`ConnectApi.FeedElementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-element.md)

      Specify rich text, including mentions. Optionally, specify a link, a poll, an existing file, or a new file.

- _feedElementFileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      Specify the new binary file to attach to the post only if you also specify a [`NewFileAttachmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-newfileatt.md) object in the _feedElement_ parameter. Otherwise, pass `null`.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

#### Example for Posting a Feed Element with a New (Binary) File


```apex
ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
input.subjectId = 'me';

ConnectApi.ContentCapabilityInput contentInput = new ConnectApi.ContentCapabilityInput();
contentInput.title = 'Title';

ConnectApi.FeedElementCapabilitiesInput capabilities = new ConnectApi.FeedElementCapabilitiesInput();
capabilities.content = contentInput;

input.capabilities = capabilities;

String text = 'These are the contents of the new file.';
Blob myBlob = Blob.valueOf(text);
ConnectApi.BinaryInput binInput = new ConnectApi.BinaryInput(myBlob, 'text/plain', 'fileName');

ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), input, binInput);
```

### `postFeedItem(communityId, feedType, subjectId, text)`

Post a plain-text feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [postFeedElement(communityId, subjectId, feedElementType, text)](#postfeedelementcommunityid-subjectid-feedelementtype-text).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItem postFeedItem(String communityId, ConnectApi.FeedType feedType, String subjectId, String text)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      One of the following:

      -   `News`
      -   `Record`
      -   `UserProfile`

      Use `Record` to post to a group.

- _subjectId_

    - : Type: String

      The value depends on the _feedType_:

      -   `News`—ID of the context user or the keyword `me`.
      -   `Record`—ID of any record with a feed, including groups.
      -   `UserProfile`—ID of any user.

- _text_

    - : Type: String

      Text of the feed item. Mentions are downgraded to plain text. To include a mention that links to the user, call the [`postFeedItem(communityId, feedType, subjectId, feedItemInput, feedItemFileUpload)`](#postfeeditemcommunityid-feedtype-subjectid-feediteminput-feeditemfileupload) method and pass the mention in a `ConnectApi.FeedItemInput` object.

#### Return Value

Type: [`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item.md)

**note:** Triggers on FeedItem objects run before their attachment and capabilities information is saved, which means that `ConnectApi.FeedItem.attachment` information and `ConnectApi.FeedElement.capabilities` information may not be available in the trigger.

#### Usage

Feed items and comments can contain up to 10,000 characters.

Posts to `ConnectApi.FeedType.UserProfile` in API versions 23.0 and 24.0 created user status updates, not feed items. For posts to the User Profile Feed in those API versions, the character limit is 1,000 characters.

### `postFeedItem(communityId, feedType, subjectId, feedItemInput, feedItemFileUpload)`

Post a rich-text feed item to a feed. Use this method to include mentions and hashtag topics and to attach a file to a feed item. You can also use this method to share a feed item and add a comment.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [postFeedElement(communityId, feedElement, feedElementFileUpload)](#postfeedelementcommunityid-feedelement-feedelementfileupload).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItem postFeedItem(String communityId, ConnectApi.FeedType feedType, String subjectId, ConnectApi.FeedItemInput feedItemInput, ConnectApi.BinaryInput feedItemFileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      One of the following:

      -   `News`
      -   `Record`
      -   `UserProfile`

      To post a feed item to a group, use `Record` and use a group ID as the _subjectId_.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _feedItemInput_

    - : Type: [`ConnectApi.FeedItem​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feeditem.md)

      In the `FeedItemInput` object, specify rich text. Optionally, in the `FeedItemInput.attachment` property, specify a link, a poll, an existing file, or a new file.

- _feedItemFileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      If you specify a [`NewFileAttachmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-newfileatt.md) object in the `FeedItemInput.attachment` property, specify the new binary file to attach in this argument. Otherwise, do not specify a value.

#### Return Value

Type: [`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item.md)

**note:** Triggers on FeedItem objects run before their attachment and capabilities information is saved, which means that `ConnectApi.FeedItem.attachment` information and `ConnectApi.FeedElement.capabilities` information may not be available in the trigger.

#### Usage

Feed items and comments can contain up to 10,000 characters. Posts to `ConnectApi.FeedType.UserProfile` in API versions 23.0 and 24.0 created user status updates, not feed items. For posts to the User Profile Feed in those API versions, the character limit is 1,000 characters.

#### Example for Sharing a Feed Item and Adding a Comment

To share a feed item and add a comment, create a `ConnectApi.FeedItemInput` object containing the comment and the feed item to share. Then pass the object to `ConnectApi.ChatterFeeds.postFeeditem` in the _feedItemInput_ argument. The message segments in the message body input are used as the comment.


```apex
ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
input.originalFeedItemId = '0D5D0000000JuAG';

ConnectApi.MessageBodyInput body = new ConnectApi.MessageBodyInput();
List<ConnectApi.MessageSegmentInput> segmentList = new List<ConnectApi.MessageSegmentInput>();
ConnectApi.TextSegmentInput textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = 'I hope you enjoy this post I found in another group.';
segmentList.add((ConnectApi.MessageSegmentInput)textSegment);
body.messageSegments = segmentList;
input.body = body;

ConnectApi.ChatterFeeds.postFeedItem(null, ConnectApi.FeedType.UserProfile, 'me', input, null);

```

#### Example for Posting a Mention to a User Profile Feed

To post to a user profile feed and include an @mention, call the `ConnectApi.ChatterFeeds.postFeedItem` method.


```apex
String communityId = null;
ConnectApi.FeedType feedType = ConnectApi.FeedType.UserProfile;

ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
ConnectApi.MessageBodyInput messageInput = new ConnectApi.MessageBodyInput();
ConnectApi.TextSegmentInput textSegment;
ConnectApi.MentionSegmentInput mentionSegment = new ConnectApi.MentionSegmentInput();

messageInput.messageSegments = new List<ConnectApi.MessageSegmentInput>();

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = 'Hey there ';
messageInput.messageSegments.add(textSegment);

mentionSegment.id = '005D0000001LLO1';
messageInput.messageSegments.add(mentionSegment);

textSegment = new ConnectApi.TextSegmentInput();
textSegment.text = '. How are you?';
messageInput.messageSegments.add(textSegment);

input.body = messageInput;

ConnectApi.FeedItem feedItemRep = ConnectApi.ChatterFeeds.postFeedItem(communityId, feedType, 'me', input, null);

```

### `searchFeedItems(communityId, q)`

Get the feed items that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElements(communityId, q)](#searchfeedelementscommunityid-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItems(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItems(communityId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemscommunityid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItems(communityId, q, sortParam)`

Get the sorted feed items that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElements(communityId, q, sortParam)](#searchfeedelementscommunityid-q-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItems(String communityId, String q, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItems(communityId, q, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemscommunityid-q-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItems(communityId, q, pageParam, pageSize)`

Get a page of feed items that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElements(communityId, q, pageParam, pageSize)](#searchfeedelementscommunityid-q-pageparam-pagesize).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItems(String communityId, String q, String pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItems(communityId, q, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemscommunityid-q-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItems(communityId, q, pageParam, pageSize, sortParam)`

Get a page of sorted feed items that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElements(communityId, q, pageParam, pageSize, sortParam)](#searchfeedelementscommunityid-q-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItems(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItems(communityId, q, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemscommunityid-q-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)`

Get a page of sorted feed items that match the search criteria.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [searchFeedElements(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)](#searchfeedelementscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItems(String communityId, String q, Integer recentCommentCount, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, q)`

Get the feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, q)](#searchfeedelementsinfeedcommunityid-feedtype-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items from the `Company`, `Home`, and `Moderation` feeds that match the search criteria. Each feed item includes no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, subjectId, q)`

Get the feed items from a feed that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, subjectId, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If feed type is `UserProfile`, _subjectId_ can be any user ID. If _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items from a feed for a user or record that match the search criteria.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Order of feed items in the feed.

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Search term. Searches keywords in the user or group name. A minimum of one character is required. This parameter doesn’t support wildcards. This parameter is required.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items from a feed that match the search criteria. Each feed item includes no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)`

Get a page of sorted feed items from a feed for a user or record that match the search criteria. Each feed item includes no more than the specified number of comments. Specify whether to return feed items posted by internal (non-Experience Cloud site) users only.

#### API Version

30.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)](#searchfeedelementsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly).

#### Available to Guest Users

31.0 only

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Value must be `ConnectApi.FeedType.Record`.

**_subjectId_**

Type: String

Any record ID, including a group ID.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q)`

Get the feed items that match the search criteria from a feed filtered by a key prefix for a user.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-q).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFilterFeed(String communityId, String subjectId, String keyPrefix, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items that match the search criteria from a feed filtered by a key prefix for a user.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfilterfeedcommunityid-feedtype-subjectid-keyprefix-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)`

Get a page of sorted feed items that match the search criteria from a feed filtered by a key prefix for a user. Each feed item includes no more than the specified number of comments.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [searchFeedElementsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)](#searchfeedelementsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage searchFeedItemsInFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#settestsearchfeeditemsinfilterfeedcommunityid-feedtype-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `shareFeedElement(communityId, subjectId, feedElementType, originalFeedElementId)`

Share the _originalFeedElementId_ as the context user.

#### API Version

31.0–38.0

**important:** In version 39.0 and later, use [`postFeedElement(communityId, feedElement)`](#postfeedelementcommunityid-feedelement) or [`updateFeedElement(communityId, feedElementId, feedElement)`](#updatefeedelementcommunityid-feedelementid-feedelement) with the [`ConnectApi.FeedEntityShareCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-entity-share-capability.md) to share a feed entity with a feed element.

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElement shareFeedElement(String communityId, String subjectId, ConnectApi.FeedElementType feedElementType, String originalFeedElementId)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

The ID of the user or group with whom to share the feed element.

**_feedElementType_**

Type: [`ConnectApi.​FeedElement​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedelementtype)

Values are:

-   `Bundle`—A container of feed elements. A bundle also has a body made up of message segments that can always be gracefully degraded to text-only values.
-   `FeedItem`—A feed item has a single parent and is scoped to oneExperience Cloud site or across all Experience Cloud sites. A feed item can have capabilities such as bookmarks, canvas, content, comment, link, poll. Feed items have a body made up of message segments that can always be gracefully degraded to text-only values.
-   `Recommendation`—A recommendation is a feed element with a recommendations capability. A recommendation suggests records to follow, groups to join, or applications that are helpful to the context user.

**_originalFeedElementId_**

Type: String

The ID of the feed element to share.

#### Return Value

Type: [`ConnectApi.FeedElement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element.md)

#### Example


```apex
ConnectApi.ChatterFeeds.shareFeedElement(null, '0F9RR0000004CPw', ConnectApi.FeedElementType.FeedItem, '0D5RR0000004Gxc');
```

### `shareFeedItem(communityId, feedType, subjectId, originalFeedItemId)`

Share the _originalFeedItemId_ to the feed specified by the _feedType_.

#### API Version

28.0–31.0

**important:** -   In version 32.0–38.0, use [`shareFeedElement(communityId, subjectId, feedElementType, originalFeedElementId)`](#sharefeedelementcommunityid-subjectid-feedelementtype-originalfeedelementid).
-   In version 39.0 and later, use [`postFeedElement(communityId, feedElement)`](#postfeedelementcommunityid-feedelement) or [`updateFeedElement(communityId, feedElementId, feedElement)`](#updatefeedelementcommunityid-feedelementid-feedelement) with the [`ConnectApi.FeedEntityShareCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-feed-entity-share-capability.md).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItem shareFeedItem(String communityId, ConnectApi.FeedType feedType, String subjectId, String originalFeedItemId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      One of the following:

      -   `News`
      -   `Record`
      -   `UserProfile`

      To share a feed item with a group, use `Record` and use a group ID as the _subjectId_.

- _subjectId_

    - : Type: String

      The value depends on the value of _feedType_:

      -   `News`—_subjectId_ must be the ID of the context user or the keyword `me`.
      -   `Record`—_subjectId_ can be a group ID or the ID of the context user (or `me`).
      -   `UserProfile`—_subjectId_ can be any user ID.

- _originalFeedItemId_

    - : Type: String

      The ID of the feed item to share.

#### Return Value

Type: [`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item.md)

#### Example

To share a feed item with a group, pass in the Experience Cloud site ID (or `null`), the feed type `Record`, the group ID, and the ID of the feed item to share.


```apex
ConnectApi.ChatterFeeds.shareFeedItem(null, ConnectApi.FeedType.Record, '0F9D00000000izf', '0D5D0000000JuAG');

```

### `updateBookmark(communityId, feedItemId, isBookmarkedByCurrentUser)`

Bookmark a feed item or remove a bookmark from a feed item.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [updateFeedElementBookmarks(communityId, feedElementId, bookmarks)](#updatefeedelementbookmarkscommunityid-feedelementid-bookmarks) or [updateFeedElementBookmarks(communityId, feedElementId, isBookmarkedByCurrentUser)](#updatefeedelementbookmarkscommunityid-feedelementid-isbookmarkedbycurrentuser).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItem updateBookmark(String communityId, String feedItemId, Boolean isBookmarkedByCurrentUser)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID for a feed item.

- _isBookmarkedByCurrentUser_

    - : Type: Boolean

      —Specifying `true` adds the feed item to the list of bookmarks for the context user. Specify `false` to remove a bookmark.

#### Return Value

Type: [`ConnectApi.FeedItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item.md)

### `voteOnFeedPoll(communityId, feedItemId, myChoiceId)`

Vote or change your vote on a feed poll.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [voteOnFeedElementPoll(communityId, feedElementId, myChoiceId)](#voteonfeedelementpollcommunityid-feedelementid-mychoiceid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedPoll voteOnFeedPoll(String communityId, String feedItemId, String myChoiceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedItemId_

    - : Type: String

      ID of the feed item that is associated with the poll.

- _myChoiceId_

    - : Type: String

      ID of the item in the poll you’re voting for.

#### Return Value

Type: [`ConnectApi.FeedPoll`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feedpoll.md)

### `setTestGetFeedItemsFromFeed(communityId, feedType, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, subjectId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-subjectid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​FromFeed` is called with matching parameters in a test context. Use the get feed method with the same parameters or the code throws an exception.

#### API Version

30.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, Boolean showInternalOnly, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `getFeedItems​​FromFilterFeed` method is called in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFilterFeed(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, updatedSince, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the `getFeedItemsFromFilterFeedUpdatedSince` method is called in a test context.

#### API Version

30.0–31.0

#### Signature

`public static Void setTestGetFeedItemsFromFilterFeedUpdatedSince(String communityId, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String updatedSince, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_updatedSince_**

Type: String

Opaque token containing information about the last modified date of the feed. Do not construct this token. To retrieve this token, call `getFeedItemsFromFilterFeed` and take the value from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsFromFilterFeedUpdatedSince(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsfromfilterfeedupdatedsincecommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince, ConnectApi.FeedItemPage, results)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

30.0–31.0

#### Signature

`public static Void setTestGetFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedItemPage results)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsUpdatedSince(communityId, feedType, recentCommentCount, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsupdatedsincecommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

30.0–31.0

#### Signature

`public static Void setTestGetFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

One of these values:

-   `Files`
-   `Groups`
-   `News`
-   `People`
-   `Record`

**_subjectId_**

Type: String

If _feedType_ is `ConnectApi.Record`, _subjectId_ can be any record ID, including a group ID. Otherwise, it must be the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​UpdatedSince` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

30.0–31.0

#### Signature

`public static Void setTestGetFeedItemsUpdatedSince(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, String updatedSince, Boolean showInternalOnly, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

One of these values:

-   `Files`
-   `Groups`
-   `News`
-   `People`
-   `Record`

**_subjectId_**

Type: String

If _feedType_ is `ConnectApi.Record`, _subjectId_ can be any record ID, including a group ID. Otherwise, it must be the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_updatedSince_**

Type: String

An opaque token containing information about the last modified date of the feed. Do not construct this token. Retrieve this token from the `updatesToken` property of the `ConnectApi.FeedItemPage` response body.

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItemsUpdatedSince(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, updatedSince, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeeditemsupdatedsincecommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-updatedsince-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItems(communityId, q, result)`

Register a test feed item page to be returned when `searchFeedItems(communityId, q)` is called during a test.

#### API Version

28.0–31.0

#### Signature

`public static Void searchFeedItems(String communityId, String q, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItems(communityId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemscommunityid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItems(communityId, q, sortParam, result)`

Register a test feed item page to be returned when `searchFeedItems(String, String, ConnectApi.FeedSortOrder)` is called during a test.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItems(String communityId, String q, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

The feed item test page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItems(communityId, q, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemscommunityid-q-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItems(communityId, q, pageParam, pageSize, result)`

Register a test feed item page to be returned when `searchFeedItems(String, String, String, Integer)` is called during a test.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItems(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: String

      Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      The test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItems(communityId, q, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemscommunityid-q-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItems(communityId, q, pageParam, pageSize, sortParam, result)`

Register a test feed item page to be returned when `searchFeedItems(String, String, String, Integer, ConnectApi.FeedSortOrder)` is called during a test.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItems(String communityId, String q, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

The test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItems(communityId, q, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemscommunityid-q-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam, result)`

Register a test feed item page to be returned when `searchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)` is called during a test.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestSearchFeedItems(String communityId, String q, Integer recentCommentCount, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

The test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItems(communityId, q, recentCommentCount, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemscommunityid-q-recentcommentcount-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String q, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values are `Company`, `DirectMessageModeration`, `DirectMessages`, `Home`, `Isolated`, `Moderation`, and `PendingReview`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String q, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedType_

    - : Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

      Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

- _subjectId_

    - : Type: String

      If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, subjectId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-subjectid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, subjectId, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-subjectid-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, Boolean showInternalOnly, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessages`, `Filter`, `Landing`, and `Streams`.

**_subjectId_**

Type: String

If _feedType_ is `Record`, _subjectId_ can be any record ID, including a group ID. If _feedType_ is `Streams`, _subjectId_ must be a stream ID. If _feedType_ is `Topics`, _subjectId_ must be a topic ID. If _feedType_ is `UserProfile`, _subjectId_ can be any user ID. If the _feedType_ is any other value, _subjectId_ must be the ID of the context user or the alias `me`.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.​FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_showInternalOnly_**

Type: Boolean

Specifies whether to show only feed items from internal (non-Experience Cloud site) users (`true`), or not (`false`). The default value is `false`.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFeed(communityId, feedType, subjectId, recentCommentCount, density, pageParam, pageSize, sortParam, q, showInternalOnly)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfeedcommunityid-feedtype-subjectid-recentcommentcount-density-pageparam-pagesize-sortparam-q-showinternalonly)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFilterFeed(String communityId, String subjectId, String keyPrefix, String q, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _keyPrefix_

    - : Type: String

      A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Specify the test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFilterFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String keyPrefix, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.​FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Specify the test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchFeedItemsInFilterFeed(communityId, feedType, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when the matching `ConnectApi.searchFeedItemsInFilterFeed` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestSearchFeedItemsInFilterFeed(String communityId, ConnectApi.FeedType feedType, String subjectId, String keyPrefix, Integer recentCommentCount, ConnectApi.FeedDensity density, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, String q, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_feedType_**

Type: [`ConnectApi.FeedType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedtype)

Type of feed. Valid values include every `ConnectApi.FeedType` except `Company`, `DirectMessageModeration`, `DirectMessages`, `Filter`, `Home`, `Isolated`, `Landing`, `Moderation`, and `PendingReview`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_keyPrefix_**

Type: String

A key prefix that specifies record type. A key prefix is the first three characters in the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_density_**

Type: [`ConnectApi.FeedDensity`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeeddensity)

Specify the amount of content in a feed.

-   `AllUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations.
-   `FewerUpdates`—Displays all updates from people and records the user follows and groups the user is a member of. Also displays custom recommendations, but hides some system-generated updates from records.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.​FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_q_**

Type: String

Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Specify the test feed item page.

#### Return Value

Type: Void

**See Also**  


-   [searchFeedItemsInFilterFeed(communityId, subjectId, keyPrefix, recentCommentCount, density, pageParam, pageSize, sortParam, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#searchfeeditemsinfilterfeedcommunityid-subjectid-keyprefix-recentcommentcount-density-pageparam-pagesize-sortparam-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

