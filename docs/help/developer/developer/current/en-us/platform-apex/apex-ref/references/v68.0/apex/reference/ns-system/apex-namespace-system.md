---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3710321be9c689bb1258f02026128666b49ed777bf4a72c4ee8d72f9c66103a
title: System Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/apex-namespace-system.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 930c7ba578fbe7b15a5cb886cce003cc4508101675e2f1d4ee09fd7ca4f97ae6
products:
  - Salesforce Platform
---

# System Namespace

The `System` namespace provides classes and methods for core Apex functionality.

The following are the classes in the `System` namespace.

-   **[AccessLevel Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/accesslevel/apex-class-system-accesslevel.md#accesslevel-class)**  


    Defines the different modes, such as system or user mode, that Apex database operations execute in.

-   **[AccessType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/accesstype/apex-enum-system-accesstype.md)**  


    Specifies the access check type for the fields of an sObject.

-   **[Address Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/address/apex-class-system-address.md#address-class)**  


    Contains methods for accessing the component fields of address compound fields.

-   **[Answers Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/answers/apex-classes-answers.md#answers-class)**  


    Represents zone answers.

-   **[ApexPages Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/apexpages/apex-methods-system-apexpages.md#apexpages-class)**  


    Use `ApexPages` to add and check for messages associated with the current page, as well as to reference the current page.

-   **[Approval Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/approval/apex-methods-system-approval.md#approval-class)**  


    Contains methods for processing approval requests and setting approval-process locks and unlocks on records.

-   **[Assert Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/assert/apex-class-system-assert.md#assert-class)**  


    Contains methods to assert various conditions with test methods, such as whether two values are the same, a condition is true, or a variable is null.

-   **[AsyncInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/asyncinfo/apex-class-system-asyncinfo.md#asyncinfo-class)**  


    Provides methods to get the current stack depth, maximum stack depth, and the minimum queueable delay for Queueable transactions, and to determine if maximum stack depth is set.

-   **[AsyncOptions Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/asyncoptions/apex-class-system-asyncoptions.md#asyncoptions-class)**  


    Contains maximum stack depths for queueable transactions and the minimum queueable delay in minutes. Passed as parameter to the `System.enqueueJob()` method to define a unique queueable job signature, the maximum stack depth for queueable transactions and the minimum queueable delay in minutes.

-   **[Blob Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/blob/apex-methods-system-blob.md#blob-class)**  


    Contains methods for the Blob primitive data type.

-   **[Boolean Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)**  


    Contains methods for the Boolean primitive data type.

-   **[BusinessHours Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/businesshours/apex-classes-businesshours.md#businesshours-class)**  


    Use the `BusinessHours` methods to set the business hours at which your customer support team operates.

-   **[CallbackStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/callbackstatus/apex-enum-system-callbackstatus.md)**  


    Specifies the status of asynchronous requests to an external system.

-   **[Callable Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/callable/apex-interface-system-callable.md#callable-interface)**  


    Enables developers to use a common interface to build loosely coupled integrations between Apex classes or triggers, even for code in separate packages. Agreeing upon a common interface enables developers from different companies or different departments to build upon one another’s solutions. Implement this interface to enable the broader community, which might have different solutions than the ones you had in mind, to extend your code’s functionality.

-   **[Cases Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/cases/apex-class-system-cases.md)**  


    Use the `Cases` class to interact with case records.

-   **[Collator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/collator/apex-class-system-collator.md#collator-class)**  


    Contains methods to get locale-specific instances that can be used for comparisons and sorting. Use the `getInstance()` method to obtain the Collator instance for a given locale and pass the Collator as the Comparator parameter to the `list.sort()` method.

-   **[Comparable Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/comparable/apex-comparable.md#comparable-interface)**  


    Adds sorting support for Lists that contain non-primitive types, that is, Lists of user-defined types. Your implementation must explicitly handle null inputs in the `compareTo()` method to avoid a null pointer exception.

-   **[Comparator Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/comparator/apex-interface-system-comparator.md#comparator-interface)**  


    Implement different sort orders with the Comparator interface’s `compare()` method, and pass the Comparator as a parameter to `List.sort()`. Your implementation must explicitly handle null inputs in the `compare()` method to avoid a null pointer exception.

-   **[Continuation Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/continuation/apex-class-system-continuation.md#continuation-class)**  


    Use the `Continuation` class to make callouts asynchronously to a SOAP or REST Web service.

-   **[Cookie Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/cookie/apex-classes-sites-cookie.md#cookie-class)**  


    The `Cookie` class lets you access cookies for your Salesforce site using Apex.

-   **[Crypto Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/crypto/apex-classes-restful-crypto.md#crypto-class)**  


    Provides methods for creating digests, message authentication codes, and signatures, as well as encrypting and decrypting information.

-   **[Custom Metadata Type Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/custommetadatatype/apex-methods-system-custom-metadata-types.md#custom-metadata-type-methods)**  


    Custom metadata types are customizable, deployable, packageable, and upgradeable application metadata. All custom metadata is exposed in the application cache, which allows access without repeated queries to the database. The metadata is then available for formula fields, validation rules, flows, Apex, and SOAP API. All methods are static.

-   **[Custom Settings Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/customsetting/apex-methods-system-custom-settings.md#custom-settings-methods)**  


    Custom settings are similar to custom objects and enable application developers to create custom sets of data, as well as create and associate custom data for an organization, profile, or specific user. All custom settings data is exposed in the application cache, which enables efficient access without the cost of repeated queries to the database. This data is then available for formula fields, validation rules, flows, Apex, and the SOAP API.

-   **[Database Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/database/apex-methods-system-database.md#database-class)**  


    Contains methods for creating and manipulating data.

-   **[Date Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/date/apex-methods-system-date.md#date-class)**  


    Contains methods for the Date primitive data type.

-   **[Datetime Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)**  


    Contains methods for the Datetime primitive data type.

-   **[Decimal Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/decimal/apex-methods-system-decimal.md#decimal-class)**  


    Contains methods for the Decimal primitive data type.

-   **[Domain Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/domain/apex-class-system-domain.md#domain-class)**  


    Represents an existing domain hosted by Salesforce that serves the org or its content. Contains methods to obtain information about these domains, such as the domain type, My Domain name, and sandbox name.

-   **[DomainCreator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/domaincreator/apex-class-system-domaincreator.md#domaincreator-class)**  


    Use the DomainCreator class to return a hostname specific to the org. For example, get the org’s Visualforce hostname. Values are returned as a hostname, such as `MyDomainName.lightning.force.com` where *MyDomainName* is a placeholder value.

-   **[DomainParser Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/domainparser/apex-class-system-domainparser.md#domainparser-class)**  


    Use the DomainParser class to parse a domain that Salesforce hosts for the org and extract information about the domain.

-   **[DomainType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/domaintype/apex-enum-system-domaintype.md)**  


    Specifies the domain type for a [System.Domain](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/domain/apex-class-system-domain.md).

-   **[Double Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/double/apex-methods-system-double.md#double-class)**  


    Contains methods for the Double primitive data type.

-   **[EmailMessages Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/emailmessages/apex-class-system-emailmessages.md)**  


    Use the methods in the `EmailMessages` class to interact with emails and email threading.

-   **[EncodingUtil Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/encodingutil/apex-classes-restful-encodingutil.md#encodingutil-class)**  


    Use the methods in the `EncodingUtil` class to encode and decode URL strings, and convert strings to hexadecimal format.

-   **[Enum Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/enum/apex-methods-system-enum.md)**  


    An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Apex provides built-in enums, such as `LoggingLevel`, and you can define your own enum.

-   **[EventBus Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/eventbus/apex-class-system-eventbus.md#eventbus-class)**  


    Contains methods for publishing platform events.

-   **[Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md)**  


    An exception denotes an error that disrupts the normal flow of code execution. You can use Apex built-in exceptions or create custom exceptions. All exceptions have common methods.

-   **[ExternalServiceTest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/externalservicetest/apex-class-system-externalservicetest.md#externalservicetest-class)**  


    Provides methods to test an external service's asynchronous callouts, enables sending a mock request, asserts the expected request payload, then triggers the mocked external service’s asynchronous callback response.

-   **[FeatureManagement Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/featuremanagement/apex-class-system-featuremanagement.md#featuremanagement-class)**  


    Use the methods in the `System.FeatureManagement` class to check and modify the values of feature parameters, and to show or hide custom objects and custom permissions in your subscribers’ orgs.

-   **[Finalizer Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/finalizer/apex-interface-system-finalizer.md#finalizer-interface)**  


    Use this interface to attach actions that are executed at the end of asynchronous Queueable job executions. A specific use case is to design recovery actions when a Queueable job fails.

-   **[FinalizerContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/finalizercontext/apex-interface-system-finalizercontext.md#finalizercontext-interface)**  


    Represents the parameter type of the `execute` method in a class that implements the Finalizer interface. This interface is implemented internally by Apex. The System.FinalizerContext interface contains four methods: `getAsyncApexJobId`, `getRequestId`, `getResult`, and `getException`. An instance of `System.FinalizerContext` is injected by the Apex runtime engine as an argument to the `Finalizer.execute` method.

-   **[FlexQueue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/flexqueue/apex-class-system-flexqueue.md#flexqueue-class)**  


    Contains methods that reorder batch jobs in the Apex flex queue.

-   **[Formula Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/formula/apex-class-system-formula.md#formula-class)**  


    Contains methods to get a builder for creating a formula instance and to update all formula fields on the input SObjects.

-   **[FormulaRecalcFieldError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/formularecalcfielderror/apex-class-system-formularecalcfielderror.md#formularecalcfielderror-class)**  


    The return type of the `FormulaRecalcResult.getErrors` method.

-   **[FormulaRecalcResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/formularecalcresult/apex-class-system-formularecalcresult.md#formularecalcresult-class)**  


    The return type of the `Formula.recalculateFormulas` method.

-   **[Http Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/http/apex-classes-restful-http-http.md#http-class)**  


    Use the `Http` class to initiate an HTTP request and response.

-   **[HttpCalloutMock Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/httpcalloutmock/apex-interface-httpcalloutmock.md#httpcalloutmock-interface)**  


    Enables sending fake responses when testing HTTP callouts.

-   **[HttpRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/httprequest/apex-classes-restful-http-httprequest.md#httprequest-class)**  


    Use the `HttpRequest` class to programmatically create HTTP requests like GET, POST, PATCH, PUT, and DELETE.

-   **[HttpResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-class)**  


    Use the `HttpResponse` class to handle the HTTP response returned by the `Http` class.

-   **[Id Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/id/apex-methods-system-id.md#id-class)**  


    Contains methods for the ID primitive data type.

-   **[Ideas Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/ideas/apex-classes-ideas.md#ideas-class)**  


    Represents zone ideas.

-   **[InstallHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/installhandler/apex-install-handler.md#installhandler-interface)**  


    Enables custom code to run after a managed package installation or upgrade.

-   **[Integer Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/integer/apex-methods-system-integer.md#integer-class)**  


    Contains methods for the Integer primitive data type.

-   **[IntegrationTest Class (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/integrationtest/apex-class-system-integrationtest.md#integrationtest-class-developer-preview)**  


    Contains the `commitTestOnly()` method that can be called from an `@IntegrationMethod` to commit data mid-transaction so that it’s visible to service threads such as Agentforce and Data 360.

-   **[JSON Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/json/apex-class-system-json.md#json-class)**  


    Contains methods for serializing Apex objects into JSON format and deserializing JSON content that was serialized using the `serialize` method in this class.

-   **[JSONGenerator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/jsongenerator/apex-class-system-jsongenerator.md#jsongenerator-class)**  


    Contains methods used to serialize objects into JSON content using the standard JSON encoding.

-   **[JSONParser Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/jsonparser/apex-class-system-jsonparser.md#jsonparser-class)**  


    Represents a parser for JSON-encoded content.

-   **[JSONToken Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/jsontoken/apex-enum-system-jsontoken.md)**  


    Contains all token values used for parsing JSON content.

-   **[JweToken Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/jwetoken/apex-class-system-jwetoken.md#jwetoken-class)**  


    Represents a parsed JWE (JSON Web Encryption) token in the compact serialization form defined by RFC 7516. A JweToken holds the components needed for decryption: protected header, ephemeral public key, wrapped content encryption key, initialization vector, ciphertext, authentication tag, and Additional Authenticated Data (AAD).

-   **[Label Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/label/apex-class-system-label.md#label-class)**  


    Provides methods to retrieve a custom label or to check if translation exists for a label in a specific language and namespace. Label names are dynamically resolved at run time, overriding the user’s current language if a translation exists for the requested language. You can’t access labels that are protected in a different namespace.

-   **[Limits Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/limits/apex-methods-system-limits.md#limits-class)**  


    Contains methods that return limit information for specific resources.

-   **[List Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/list/apex-methods-system-list.md#list-class)**  


    Contains methods for the List collection type.

-   **[Location Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/location/apex-class-system-location.md#location-class)**  


    Contains methods for accessing the component fields of geolocation compound fields.

-   **[LoggingLevel Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/logginglevel/apex-enum-system-logginglevel.md)**  


    Specifies the logging level for the `System.debug` method.

-   **[Long Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/long/apex-methods-system-long.md#long-class)**  


    Contains methods for the Long primitive data type.

-   **[Map Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/map/apex-methods-system-map.md#map-class)**  


    Contains methods for the Map collection type.

-   **[Matcher Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/matcher/apex-classes-pattern-and-matcher-matcher-methods.md#matcher-class)**  


    Matchers use Patterns to perform match operations on a character string.

-   **[Math Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/math/apex-methods-system-math.md#math-class)**  


    Contains methods for mathematical operations.

-   **[Messaging Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/messaging/apex-classes-email-outbound-messaging.md#messaging-class)**  


    Contains messaging methods used when sending a single or mass email.

-   **[MultiStaticResourceCalloutMock Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/multistaticresourcecalloutmock/apex-methods-system-multistaticresourcecalloutmock.md#multistaticresourcecalloutmock-class)**  


    Utility class used to specify a fake response using multiple resources for testing HTTP callouts.

-   **[Network Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/network/apex-classes-network.md#network-class)**  


    Manage Experience Cloud sites.

-   **[Object Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/object/apex-class-system-object.md#object-class)**  


    Contains methods that are implemented by all Apex types.

-   **[OrgLimit Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/orglimit/apex-class-system-orglimit.md#orglimit-class)**  


    Contains methods that provide the name, maximum value, and current value of an org limit.

-   **[OrgLimits Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/orglimits/apex-class-system-orglimits.md#orglimits-class)**  


    Contains methods that provide a list or map of all OrgLimit instances for Salesforce your org, such as SOAP API requests, Bulk API requests, and Streaming API limits.

-   **[PageReference Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/pagereference/apex-system-pagereference.md)**  


    A PageReference is a reference to an instantiation of a page. Among other attributes, PageReferences consist of a URL and a set of query parameter names and values.

-   **[Packaging Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/packaging/apex-class-system-packaging.md#packaging-class)**  


    Contains a method for obtaining information about managed and unlocked packages.

-   **[Pattern Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/pattern/apex-classes-pattern-and-matcher-pattern-methods.md#pattern-class)**  


    Represents a compiled representation of a regular expression.

-   **[ParentJobResult Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/parentjobresult/apex-enum-system-parentjobresult.md)**  


    Specifies the success or exception status of the parent Queueable job to which a Transaction Finalizer is attached.

-   **[Queueable Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/queueable/apex-class-system-queueable.md#queueable-interface)**  


    Enables the asynchronous execution of Apex jobs that can be monitored.

-   **[QueueableContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/queueablecontext/apex-interface-system-queueablecontext.md#queueablecontext-interface)**  


    Represents the parameter type of the `execute()` method in a class that implements the `Queueable` interface and contains the job ID. This interface is implemented internally by Apex.

-   **[QueueableDuplicateSignature Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/queueableduplicatesignature/apex-class-system-queueableduplicatesignature.md#queueableduplicatesignature-class)**  


    Used in the `AsyncOptions` class to store the queueable job signature in the `DuplicateSignature` property.

-   **[QueueableDuplicateSignature.Builder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/queueableduplicatesignature-builder/apex-class-system-queueableduplicatesignature-builder.md#queueableduplicatesignaturebuilder-class)**  


    Build a unique signature for your queueable job using this inner builder class. The `build()` class method builds a `QueueableDuplicateSignature` object, with input from the `addId()`, `addInteger()`, and `addString()` methods. Use the `DuplicateSignature` property in the `AsyncOptions` class to store the queueable job signature. Enqueue your job by using the `System.enqueueJob()` with the `AsyncOptions` parameter.

-   **[QuickAction Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/quickaction/apex-class-system-quickaction.md#quickaction-class)**  


    Use Apex to request and process actions on objects that allow custom fields, on objects that appear in a Chatter feed, or on objects that are available globally.

-   **[Quiddity Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/quiddity/apex-enum-system-quiddity.md)**  


    Specifies a Quiddity value used by the methods in the [System.Request](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/request/apex-class-system-request.md) class

-   **[RemoteObjectController](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/remoteobjectcontroller/apex-class-system-remoteobjectcontroller.md#remoteobjectcontroller)**  


    Use `RemoteObjectController` to access the standard Visualforce Remote Objects operations in your Remote Objects override methods.

-   **[Request Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/request/apex-class-system-request.md#request-class)**  


    Contains methods to obtain the request ID and Quiddity value of the current Salesforce request.

-   **[ResetPasswordResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/resetpasswordresult/apex-class-system-resetpasswordresult.md#resetpasswordresult-class)**  


    Represents the result of a password reset.

-   **[RestContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/restcontext/apex-methods-system-restcontext.md#restcontext-class)**  


    Contains the `RestRequest` and `RestResponse` objects.

-   **[RestRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/restrequest/apex-methods-system-restrequest.md#restrequest-class)**  


    Use the `System.RestRequest` class to access and pass request data in a RESTful Apex method.

-   **[RestResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/restresponse/apex-methods-system-restresponse.md#restresponse-class)**  


    Represents an object used to pass data from an Apex RESTful Web service method to an HTTP response.

-   **[SandboxPostCopy Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/sandboxpostcopy/apex-interface-system-sandboxpostcopy.md#sandboxpostcopy-interface)**  


    To make your sandbox environment business ready, automate data manipulation or business logic tasks. Extend this interface and add methods to perform post-copy tasks, then specify the class during sandbox creation.

-   **[Schedulable Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/schedulable/apex-interface-system-schedulable.md#schedulable-interface)**  


    The class that implements this interface can be scheduled to run at different intervals.

-   **[SchedulableContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/schedulablecontext/apex-interface-system-schedulablecontext.md#schedulablecontext-interface)**  


    Represents the parameter type of a method in a class that implements the `Schedulable` interface and contains the scheduled job ID. This interface is implemented internally by Apex.

-   **[Schema Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/schema/apex-methods-system-schema.md#schema-class)**  


    Contains methods for obtaining schema describe information.

-   **[Search Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/search/apex-methods-system-search.md#search-class)**  


    Use the methods of the Search class to perform dynamic SOSL queries.

-   **[Security Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/security/apex-class-system-security.md#security-class)**  


    Contains methods to securely implement Apex applications.

-   **[SelectOption Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/selectoption/apex-pages-selectoption.md#selectoption-class)**  


    A `SelectOption` object specifies one of the possible values for a Visualforce` selectCheckboxes`, `selectList`, or `selectRadio` component.

-   **[Set Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/set/apex-methods-system-set.md#set-class)**  


    Represents a collection of unique elements with no duplicate values.

-   **[Site Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/site/apex-classes-sites.md#site-class)**  


    Use the `Site` Class to manage your sites. Change, reset, validate, and check the expiration of passwords. Create site users, person accounts, and portal users. Get the admin email and ID. Get various URLs, the path prefix, the ID, the template, and the type of the site. Log in to the site.

-   **[SObject Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)**  


    Contains methods for the sObject data type.

-   **[SObjectAccessDecision Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/sobjectaccessdecision/apex-class-system-sobjectaccessdecision.md#sobjectaccessdecision-class)**  


    Contains the results of a call to the [Security.stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method and methods to retrieve those results.

-   **[SoqlStubProvider Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/soqlstubprovider/apex-class-system-soqlstubprovider.md#soqlstubprovider-class)**  


    Contains a method to create a mock test class for handling SOQL query responses for Data 360 data model objects (DMOs).

-   **[StaticResourceCalloutMock Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/staticresourcecalloutmock/apex-methods-system-staticresourcecalloutmock.md#staticresourcecalloutmock-class)**  


    Utility class used to specify a fake response for testing HTTP callouts.

-   **[String Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/string/apex-methods-system-string.md#string-class)**  


    Contains methods for the String primitive data type.

-   **[StubProvider Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/stubprovider/apex-interface-system-stubprovider.md#stubprovider-interface)**  


    `StubProvider` is a callback interface that you can use as part of the Apex stub API to implement a mocking framework. Use this interface with the `Test.createStub()` method to create stubbed Apex objects for testing.

-   **[System Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/system/apex-methods-system-system.md#system-class)**  


    Contains methods for system operations, such as writing debug messages and scheduling jobs.

-   **[Test Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/test/apex-methods-system-test.md#test-class)**  


    Contains methods related to Apex tests.

-   **[Time Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/time/apex-methods-system-time.md#time-class)**  


    Contains methods for the Time primitive data type.

-   **[TimeZone Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/timezone/apex-methods-system-timezone.md#timezone-class)**  


    Represents a time zone. Contains methods for creating a new time zone and obtaining time zone properties, such as the time zone ID, offset, and display name.

-   **[Trigger Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/trigger/apex-class-system-trigger.md)**  


    Use the `Trigger` class to access run-time context information in a trigger, such as the type of trigger or the list of sObject records that the trigger operates on.

-   **[TriggerOperation Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/triggeroperation/apex-enum-system-triggeroperation.md)**  


    System.TriggerOperation enum values are associated with trigger events.

-   **[Type Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/type/apex-methods-system-type.md#type-class)**  


    Contains methods for getting the Apex type that corresponds to an Apex class and for instantiating new types.

-   **[UninstallHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/uninstallhandler/apex-uninstall-handler.md#uninstallhandler-interface)**  


    Enables custom code to run after a managed package is uninstalled.

-   **[URL Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/url/apex-methods-system-url.md#url-class)**  


    Represents a uniform resource locator (URL) and provides access to parts of the URL. Enables access to the base URL used to access your Salesforce org.

-   **[UserInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/userinfo/apex-methods-system-userinfo.md#userinfo-class)**  


    Contains methods for obtaining information about the context user.

-   **[UserManagement Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/usermanagement/apex-class-system-usermanagement.md#usermanagement-class)**  


    Contains methods to manage end users, for example, to register their verification methods, verify their identity, or remove their personal information.

-   **[UUID Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/uuid/apex-class-system-uuid.md#uuid-class)**  


    Contains methods to randomly generate a version 4 universally unique identifier (UUID), compare UUIDs, and convert UUID instance to a string.

-   **[Version Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/version/apex-methods-system-version.md#version-class)**  


    Use the Version methods to get the version of a first-generation managed package (1GP) or a migrated second-generation managed package (2GP), and to compare package versions.

-   **[WebServiceCallout Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/webservicecallout/apex-class-system-webservicecallout.md#webservicecallout-class)**  


    Enables making callouts to SOAP operations on an external Web service. This class is used in the Apex stub class that is auto-generated from a WSDL.

-   **[WebServiceMock Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/webservicemock/apex-interface-webservicemock.md#webservicemock-interface)**  


    Enables sending fake responses when testing Web service callouts of a class auto-generated from a WSDL.

-   **[XmlStreamReader Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/xmlstreamreader/apex-classes-xml-xmlstream-reader.md#xmlstreamreader-class)**  


    The `XmlStreamReader` class provides methods for forward, read-only access to XML data. You can pull data from XML or skip unwanted events. You can parse nested XML content that’s up to 50 nodes deep.

-   **[XmlStreamWriter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/xmlstreamwriter/apex-classes-xml-xmlstream-writer.md#xmlstreamwriter-class)**  


    The `XmlStreamWriter` class provides methods for writing XML data.


