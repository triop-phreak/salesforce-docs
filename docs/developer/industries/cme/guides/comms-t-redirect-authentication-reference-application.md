---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21b5a7aed47c88ac9d7b91c389c0406651ef7513b777462125872b178aa4ae3d
title: Redirect Authentication Reference Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-redirect-authentication-reference-application.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-redirect-authentication-reference-application.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ee7eb66f18114601924466ff7f9d6a8bbc1aec127d2392bf86d6b9699f52ec0
products:
  - Industry Solutions
---
# Redirect Authentication Reference Application

The _redirect-authentication-reference-app_ is an example Node.js application that provides authentication using a redirection mechanism. The reference demonstration app is created for use cases where both authentication logic and the UI are present on the server-side rather than the client-side.

The redirection strategy provides the following features:

- Authentication logic is abstracted from the client application.

- A custom authentication UI is provided

The following figure illustrates the redirection architecture.

![Redirection architecture](https://developer.salesforce.com/docs/media/sdk_redirect_arch.png)

The redirect-authentication-reference-app consists os two layers:

- The Authentication Logic Layer

- The UI Layer (Views)

## Authentication Logic Layer

The authentication layer is responsible for validating the identity of a user. Currently, the reference implementation uses Firebase authorization libraries for authentication logic; however, any third-party authentication library may be used by simply replacing the Firebase library.

## UI Layer (Views)

The UI layer is responsible for providing a UI for authentication. The default UI provided by firebase is used for the reference implementation but it could be easily swapped for any custom authorization UI.

## Authorization Flow

When a request is made to the login endpoint of the server, the server redirects the user to the custom authorization UI screen. The user then enters the authorization credentials and clicks **Submit**. If the credentials provided by the user are correct the user is logged in and the user details are sent to the client using a WebSocket.

For this reference application, web sockets are used to communicate between the client and the server upon successful login. However, callbacks or any other mechanism could also be used.

Note that both the Digital Commerce Web Components and the Digital Commerce Lightning Web Components have components that could be used in conjunction with this reference implementation.

VlocityDCFirebaseRedirectStrategy and DCCustomAuthentication are the custom components respectively for Web Components and Lightning Web Components that are created as a reference implementation and could be used to interact with the server hosting the redirect-authentication-reference-app.
