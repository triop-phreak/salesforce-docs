---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9c021acb7e6f54ac346841eb14246600214ccf99fc73286bc82cedfdcebf49f2
title: Auth Exceptions
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_Auth_exceptions.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_Auth_exceptions.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c46c41866c317c7cd890a51eafe1d2103d8be0b7bbe598a1de17f560a0396ed
description: The Auth namespace contains some exception classes.
---
# Auth Exceptions

The Auth namespace contains some exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_exception_methods.htm "An exception denotes an error that disrupts the normal flow of code execution. You can use Apex built-in exceptions or create custom exceptions. All exceptions have common methods.").

The Auth namespace contains the following exception.

<table class="featureTable sort_table" summary="">


          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d65242e64">Exception</th>

              <th class="featureTableHeader vertical-align-top " id="d65242e67">Description</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.​AuthProviderPluginException</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to indicate that an error occurred when using the auth
                provider plug-in. Use to display a custom error message to the user. To get the
                error message and write it to debug log, use the <samp class="codeph apex_code"><span class="keyword">String</span> getMessage()</samp>.</td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.​ConnectedAppPlugin​Exception</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to indicate that an error occurred while running the
                custom behavior for a connected app. To get the error message and write it to debug
                log, use the <samp class="codeph apex_code"><span class="keyword">String</span> getMessage()</samp>.</td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.DiscoveryCustomErrorException</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to customize error messages that appear on Discovery
                logins and Configurable Self-Registration pages. An error message can have up to 200
                characters. Use custom error exceptions to localize error messages. <p class="p">Include this
                  exception in: </p>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Auth.MyDomainLoginDiscoveryHandler</samp> to
                    show a custom error message on the My Domain login page
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Auth.LoginDiscoveryHandler</samp> to show an
                    error message on the Experience Cloud site login page
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Auth.ConfigurableSelfRegHandler</samp> to
                    show an error message on the Experience Cloud site self-registration Verify
                    page
                  </li>

                </ul>
                <p class="p"> The Verify page shows up if you configured self-registration with either an
                  <strong class="ph uicontrol">Email</strong> or <strong class="ph uicontrol">Text Message</strong> verification
                  method. If you didn’t set up sign-up with a verification method, the error message
                  appears on the self-registration page.
                </p>
                <p class="p">To get the error message and write it
                  to debug log, use the <samp class="codeph apex_code"><span class="keyword">String</span>
                    getMessage()</samp>.</p>
              </td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.JWTBearerTokenExchange.​JWTBearerTokenExchangeException​</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to indicate a problem with the response from the token
                endpoint in the JWTBearerTokenExchange class. This exception occurs during the OAuth
                2.0 JWT bearer token flow when the HTTP response:<a name="error_jwtBearerTokenExchangeException_reasons"><!-- --></a>
                <ul class="ul bulletList" id="error_jwtBearerTokenExchangeException_reasons">
                  <li class="li">Fails to return an access token</li>

                  <li class="li">Isn’t in JSON format</li>

                  <li class="li">Returns a response code other than a 200 “OK” success code</li>

                </ul>
                <p class="p">To get the error message and write it to debug log, use the <samp class="codeph apex_code"><span class="keyword">String</span> getMessage()</samp>.</p>
              </td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph ">Auth.JWTValidationException</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throws this exception to indicate failure to validate a JWT using methods in
                the <samp class="codeph ">JWTUtil</samp> class. This exception occurs during
                the OAuth 2.0 token exchange flow in these scenarios.<ul class="ul bulletList">
                  <li class="li">Can’t parse the JWT</li>

                  <li class="li">Can’t validate the JWT using a certificate, a public key, or the remote keys
                    endpoint, depending on which method you use</li>

                </ul>
              </td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.LoginDiscoveryException</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to indicate that an error occurred when executing the
                Login Discovery handler. For an example, see LoginDiscoveryHandler Example
                Implementation. To get the error message and write it to debug log, use the <samp class="codeph apex_code"><span class="keyword">String</span> getMessage()</samp>.</td>

            </tr>

            <tr>
              <td class="entry" headers="d65242e64" data-title="Exception"><samp class="codeph apex_code">Auth.VerificationException</samp></td>

              <td class="entry" headers="d65242e67" data-title="Description">Throw this exception to trigger verification based on the passed-in policy. You
                can throw this exception in an Apex trigger or Visualforce controller. The system
                automatically sends you to the verification endpoint, if possible.<p class="p">You can’t catch
                  this exception. The exception immediately triggers the verification.</p>
              </td>

            </tr>

          </tbody>

        </table>

## Examples

This example uses AuthProviderPluginException to throw a custom exception in a custom authentication provider implementation. Use this exception if you want the end user to see a specific message, passing in the error message as a parameter. If you use another exception, users see a standard Salesforce error message.

global override Auth.OAuthRefreshResult refresh(Map<string,string> authProviderConfiguration,String refreshToken){
            HttpRequest req = new HttpRequest();
            String accessToken = null;
            String error  = null;
            try {
            
            // DEVELOPER TODO: Make a refresh token flow using refreshToken passed 
            // in as an argument to get the new access token
            // accessToken = ... 
            } catch (System.CalloutException e) {
            error = e.getMessage();
            }
            catch(Exception e) {
            error = e.getMessage();
            throw new Auth.AuthProviderPluginException('My custom error');
            }
            
            return new Auth.OAuthRefreshResult(accessToken,refreshToken, error);                
            }

This example uses Auth.VerificationException to trigger verification if a user attempts to create an account without a high assurance session.

trigger testTrigger on Account (before insert) {
    Map<String, String\> sessionMap = auth.SessionManagement.getCurrentSession();
    if(!sessionMap.get('SessionSecurityLevel').equals('HIGH\_ASSURANCE')) {
        throw new Auth.VerificationException(
            Auth.VerificationPolicy.HIGH\_ASSURANCE, 'Insert Account');
    }
}