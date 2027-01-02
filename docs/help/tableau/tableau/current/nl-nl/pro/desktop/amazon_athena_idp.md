---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a6766a9637e1bc465b65f363253c76631d5d4fd93062270d538ffe2171c07bd
title: Amazon Athena IAM OAuth instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/amazon_athena_idp.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/amazon_athena_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b49d8824922a876742e087897827af353a97ef1ca71cd46f216552c8899e9188
description: Set up OAuth 2.0/OIDC identity federation from an external IdP to Amazon Athena for Tableau.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon Athena IAM OAuth instellen

Vanaf Tableau 2023.2 kunt u OAuth 2.0/OIDC gebruiken om de identiteit van een externe identiteitsprovider (IDP) te federeren naar Amazon Athena.

Afhankelijk van de identiteitsprovider zijn er verschillende stappen nodig om de integratie te configureren. Tableau biedt alleen gedetailleerde instructies voor het configureren van Tableau-producten. Voor instructies voor het configureren van uw identiteitsprovider (zoals Okta) raadpleegt u de Help en tutorials van het desbetreffende product. Dit document biedt een globaal overzicht van het configuratieproces.

**Opmerking**: Vernieuwingstokens voor eenmalig gebruik (soms ook wel rolling vernieuwingstokens of rotatie van vernieuwingstokens genoemd) worden niet ondersteund voor OAuth-verbindingen met Tableau Cloud via Tableau Bridge. Ondersteuning voor deze tokens staat gepland voor een toekomstige release.

**Opmerking:** stappen en links die buiten de inhoud van Tableau en Salesforce vallen, zijn mogelijk niet volledig bijgewerkt of nauwkeurig.

## De identiteitsprovider (IDP) configureren

1. Maak OAuth-clients op de IDP voor Tableau Desktop en Tableau Server. De Desktop-client activeert [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) en gebruikt omleidingen via [http://localhost](http://localhost/).
2. Voeg eventuele vereiste aangepaste claims toe die worden gebruikt voor het autoriseren van rollen. Zie [Scopes vs Claims](https://curity.io/resources/learn/scopes-vs-claims/) voor meer informatie over claims en scopes.
3. Maak het Tableau OAuth-configuratiebestand. Zie [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) (OAuth-configuratie en -gebruik) op [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth) voor informatie over hoe u dit kunt doen. Relevante voorbeelden vindt u [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Zorg ervoor dat u bij Tableau OAuth-configuratie-ID's het voorvoegsel 'custom\_' gebruikt.
4. Installeer Tableau OAuth-configuratiebestanden op Tableau Desktop\-computers, Tableau Server- en Tableau Cloud-sites zoals wordt uitgelegd in het hierboven gelinkte onderwerp over OAuth-configuratie.

## IDP op AWS configureren

1. Maak de IDP-entiteit. Zie de Amazon-documenten [Federatie van webidentiteit](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html) en [Een OIDC-identiteitsprovider maken](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html).
2. De IDP moet voor de federatie met Athena worden geconfigureerd op een manier die werkt met de stuurprogramma-plug-in van Tableau. De volgende providerinformatie wordt voor zowel Tableau Server- als Tableau Desktop\-flows gebruikt:
    
    AwsCredentialsProviderClass=com.simba.athena.iamsupport.plugin.JwtCredentialsProvider  
    role\_session\_name=AthenaJWT
3. Maak specifiek rollen en beleidsregels voor de IDP. Zie [Rol voor OIDC maken](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html) in AWS-documenten.

## Rollen voor Athena configureren

Voeg de beleidsregels toe die nodig zijn voor Athena. Dit kan op veel manieren worden gedaan. Eén van die manieren is het gebruik van aangepaste claims. U kunt aangepaste claims in het openID-token gebruiken om rollen te autoriseren. Deze rollen krijgen toegang tot andere bronnen. Zie voor meer informatie:

- Zelfstudie: [federatieve toegang tot Athena configureren voor Okta-gebruikers met behulp van het vormen van data lakes en JDBC](https://docs.aws.amazon.com/athena/latest/ug/security-athena-lake-formation-jdbc-okta-tutorial.html).
- [Verfijnde toegang tot databases en tabellen in de AWS Glue Data Catalog.](https://docs.aws.amazon.com/athena/latest/ug/fine-grained-access-to-glue-resources.html)

## Verbinding maken met Athena

De gebruiker moet opgeven welke ARN (Amazon Resource Name) voor de rol moet worden aangenomen en vervolgens onder OAuth Provider (OAuth-aanbieder) de eerder geïnstalleerde OAuth-configuratie selecteren. Houd er rekening mee dat het vervolgkeuzemenu voor het selecteren van een configuratie alleen wordt weergegeven als er meerdere configuraties zijn om uit te kiezen.

Indien correct geconfigureerd, wordt de gebruiker doorgestuurd naar de IDP om tokens voor Tableau te authentiseren en autoriseren. Tableau ontvangt openID- en vernieuwingstokens. AWS kan het token en de handtekening van de IDP valideren, de claims uit het token halen, de toewijzing van claims aan de IAM-rol opzoeken en Tableau toestaan of blokkeren om de rol namens de gebruiker op zich te nemen.

[Voorbeeld: AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html)

![aanmelden op het athena-venster](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/athenaidp_signin.png)

## Tokens

Athena OAuth IAM geeft standaard het ID-token door aan het stuurprogramma. Voor on-premise klanten, waaronder klanten die Tableau Bridge gebruiken, kunt u in plaats daarvan een TDC-bestand gebruiken om het toegangstoken door te geven.

<connection-customization class='athena' enabled='true' version='10.0'>
    <vendor name='athena' />
    <driver name='athena' />
    <customizations>
        <customization name='CAP\_OAUTH\_FEDERATE\_ACCCESS\_TOKEN' value='yes'/>
    </customizations>
</connection-customization>

Zie [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) voor meer informatie over het configureren en installeren van .tdc-bestanden.

## Okta-configuratie

Als u Okta gebruikt, is het beter om een 'aangepaste autorisatieserver' te gebruiken in plaats van de 'org-autorisatieserver'. De aangepaste autorisatieservers zijn flexibeler. Er wordt standaard een aangepaste autorisatieserver gemaakt, die Standaard wordt genoemd. De autorisatie-URL ziet eruit als in het volgende voorbeeld.

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![okta-dashboard](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/athena_okta.png)