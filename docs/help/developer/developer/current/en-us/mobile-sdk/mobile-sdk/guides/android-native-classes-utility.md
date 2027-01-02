---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b6c21d93ad1933028b1766928f9326665ee01ddbe4ae06efbc4545910707858
title: Utility Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-utility.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-utility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0bbbc1064af51c5ea7102ca6b7c974718916b0bc093f572489f61b34d9acb29
products:
  - Mobile App
---
# Utility Classes

Though most of the classes in the `util` package are for internal use, several of them can also benefit third-party developers.

| Class               | Description                                                                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EventsObservable`  | See the source code for a list of all events that Mobile SDK for Android propagates.                                                                      |
| `EventsObserver`    | Implement this interface to eavesdrop on any event. This functionality is useful if you’re doing something special when certain types of events occur.    |
| `UriFragmentParser` | You can directly call this static helper class. It parses a given URI, breaks its parameters into a series of key/value pairs, and returns them in a map. |
