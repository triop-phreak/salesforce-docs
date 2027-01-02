---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 417ddda52cb3ac64d975b1100db29eb99b132976a8e5cdde5995cb306837d3da
title: Betrodd autentisering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/trusted_auth.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/trusted_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb1930923f6abad000796683b3cf1bf4e757aff461f3ac7d3aba63a3f7648bb4
description: Understand and set up trusted authentication for embedded views.
---
[Hoppa till huvudinnehåll](#main-content)

# Betrodd autentisering

När du integrerar Tableau Server-vyer på webbsidor måste alla som besöker sidan vara licensierade användare på Tableau Server. Användare som besöker sidan uppmanas att logga in på Tableau Server innan de kan se vyn. Om du redan kan autentisera användare på webbsidan eller i webbprogrammet, finns ett sätt att undvika den här uppmaningen och rädda användare från att behöva logga in två gånger genom att ställa in betrodd autentisering.

Betrodd autentisering innebär helt enkelt att du har skapat en betrodd relation mellan Tableau Server och en eller flera webbservrar. När Tableau Server tar emot begäran från dessa betrodda webbservrar antar det att webbservern har hanterat den autentisering som krävs.

Om webbservern använder SSPI (Security Support Provider Interface) behöver du inte ställa in betrodd autentisering. Du kan integrera vyer och användare får säker åtkomst till dem så länge de är licensierade Tableau Server-användare och medlemmar i din Active Directory.

**Obs!** Klientens webbläsare måste konfigureras för att tillåta [cookies från tredje part](https://help.tableau.com/v0.0/server/sv-se/trusted_auth_trouble_cookie.htm) för att använda betrodd autentisering med inbäddade vyer.

## Så fungerar betrodd autentisering

Diagrammet nedan beskriver hur betrodd autentisering fungerar mellan klientens webbläsare, webbservern/webbservrarna och Tableau Server.

![Ett diagram som visar dataflödet mellan webbservrar, Tableau Server och en klientwebbläsare.](/tableau/next/sv-se/server/sv-se/Img/trusted_auth_666x421.png)

![En blå cirkel med siffran 1 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/1ball.png)**Användare besöker webbplatsen**: När en användare besöker webbplatsen med den integrerade Tableau Server-vyn skickar den en GET-begäran till din webbserver för HTML som finns på den sidan.

![En blå cirkel med siffran 2 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/2ball.png)**Webbservern skickar en POST till Tableau Server**: Webbservern skickar en POST-begäran till den betrodda Tableau Server (till exempel, `https://<server_name>/trusted` och inte `https://<server_name>`). Den POST-begäran måste ha en `username`\-parameter. `username` \-värdet måste vara användarnamnet för en licensierad Tableau Server-användare. Om Tableau Server är värd för flera olika platser, och vyn finns på en annan plats än standardplatsen, måste POST-begäran även innehålla en `target_site`\-parameter.

![En blå cirkel med siffran 3 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/3ball.png)**Tableau Server skapar en biljett**: Tableau Server kontrollerar IP-adressen eller värdnamnet på webbservern (192.168.1.XXX i diagrammet ovan) som skickade POST-begäran. Om webbservern finns på listan som en betrodd värd skapar Tableau Server en biljett i form av en unik sträng. Biljetter måste lösas in inom tre minuter efter att de har utfärdats. Tableau Server svarar på POST-begäran med den biljetten. Om ett fel uppstår och biljetten inte kan skapas svarar dock Tableau Server med värdet `-1`. Servern måste ha en IPv4-adress. IPv6-adresser stöds inte. Se [Biljettvärde -1 returneras från Tableau Server](https://help.tableau.com/v0.0/server/sv-se/trusted_auth_trouble_1return.htm) för mer information.

![En blå cirkel med siffran 4 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/4ball.png)**Webbservern skickar URL:en till webbläsaren**: Webbservern skapar URL:en för vyn och infogar den i HTML-koden på sidan. Biljetten ingår (till exempel `https://<server_name>/trusted/<unique_ticket>/views/<view_name>`). Webbservern skickar tillbaka HTML-koden till klientens webbläsare.

![En blå cirkel med siffran 5 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/5ball.png)**Webbläsaren begär en vy från Tableau Server**: Klientens webbläsare skickar en GET-begäran till Tableau Server som inkluderar URL:en med biljetten.

![En blå cirkel med siffran 6 i vitt i mitten.](/tableau/next/sv-se/server/sv-se/Img/6ball.png)**Tableau Server löser in biljetten**: Tableau Server löser in biljetten, skapar en session, loggar in användaren, tar bort biljetten från URL:en och skickar sedan den slutliga URL:en, för den integrerade vyn, till klienten. Betrodda biljetter kan endast lösas in mot vyer.

Sessionen låter användaren komma åt alla vyer som användaren skulle haft om denne loggade in på servern. I standardkonfigurationen har användare, som autentiseras med betrodda biljetter, begränsad åtkomst vilket innebär att endast vyer är tillgängliga. De har inte åtkomst till arbetsböcker, projektsidor eller annat innehåll som hanteras på servern.

Om du vill ändra det här beteendet kan du se alternativet `wgserver.unrestricted_ticket` på [wgserver.unrestricted\_ticket](https://help.tableau.com/v0.0/server/sv-se/cli_configuration-set_tsm.htm#unrestricted_tickets).

## Hur lagras en betrodd biljett?

Tableau Server lagrar betrodda biljetter på Tableau Server-lagringsplatsen med följande process:

1. Tableau Server genererar en biljett i två delar: den första delen är ett Base64-kodat unikt ID (UUID) och den andra delen är en slumpmässig hemlig sträng med 24 tecken.
2. Tableau Server hashar den hemliga strängen och lagrar den med sitt unika ID på lagringsplatsen. Hashen tar den hemliga strängen som indata och använder en algoritm för att beräkna en unik sträng. Den här unika strängen garanterar den hemliga strängens säkerhet från obehöriga användare.
3. Tableau Server skickar Base64 UUID och den ursprungliga slumpmässiga strängen på 24 tecken till klienten.
4. Klienten returnerar Base64 UUID och den ursprungliga hemliga strängen på 24 tecken till Tableau Server som en del av en vy-begäran.
5. Tableau Server lokaliserar strängparet med Base64 UUID och hashar sedan den hemliga strängen för att verifiera att den matchar hashen som finns sparad på lagringsplatsen.

Den här processen garanterar att betrodd biljett som lagras på Tableau Server inte kan användas använda för att impersonera användare eller komma åt innehåll som skyddas av autentisering. Men då den fullständiga betrodd biljetten skickas över HTTP mellan Tableau Server och klienten är processen beroende av säker och krypterad överföring av HTTP-data. Vi rekommenderar därför att du endast driftsätter betrodda biljetter över SSL/TLS eller ett annat lager med nätverkskryptering.

## Andra artiklar i det här avsnittet