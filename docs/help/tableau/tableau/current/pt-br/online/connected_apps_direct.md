---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d976a8865f7b587e4a61dab664229bf414fb485d01d4884a7c714d4dddbaeb5e
title: Configurar aplicativos conectados com confiança direta
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ccff63a59e8a4d480d9d6d4e536438a4acad5a7c991fb805786a225fe6ed6c8
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Pular para o conteúdo principal](#main-content)

# Configurar aplicativos conectados com confiança direta

A partir do começo de janeiro de 2022, os aplicativos conectados ao Tableau permitem uma experiência de autenticação perfeita e segura, facilitando uma relação de confiança explícita entre seu site do Tableau Cloud e aplicativos externos.

**Observação:** Para que o token de sessão seja válido, os relógios do aplicativo externo e do servidor que hospeda o aplicativo externo devem ser definidos como Tempo Universal Coordenado (UTC). Se um dos relógios usar um padrão diferente, o aplicativo conectado não será confiável.

## Como os aplicativos conectados do Tableau funcionam com confiança direta

A relação de confiança entre o site do Tableau Cloud e o aplicativo externo é estabelecida e verificada por meio de um token de autenticação no padrão JSON Web Token (JWT), que usa um segredo compartilhado fornecido pelo aplicativo conectado ao Tableau e assinado pelo seu aplicativo externo.

### Principais componentes de um aplicativo conectado

Os seguintes componentes do conectado trabalham em conjunto com o JWT em seu aplicativo externo para autenticar usuários e exibir conteúdo inserido.

- **Segredos:** os segredos são chaves compartilhadas pelo Tableau e seu aplicativo externo. Eles são usados em assinaturas que formam o JWT. Um segredo é necessário ao usar aplicativos conectados para autenticação de inserção ou autorização da API REST. Os segredos podem ser criados em um aplicativo conectado, não expiram e permanecem válidos até serem excluídos.
- **Lista de permissões de domínio (pastas de trabalho inseridas somente):** você pode especificar uma lista de domínios permitidos em cada aplicativo conectado. O conteúdo do Tableau inserido por meio de um aplicativo conectado só é permitido nos domínios especificados. Isso ajuda a garantir que o conteúdo seja exposto nos domínios protegidos e aprovados por sua empresa.
- **Nível de acesso (pastas de trabalho inseridas somente):** você pode especificar qual conteúdo pode ser inserido, por meio de um aplicativo conectado, associando um aplicativo conectado a um projeto ou a todos os projetos. Se você especificar um projeto, apenas o conteúdo do projeto selecionado pode ser inserido por meio do aplicativo conectado. Se quiser especificar vários projetos, você deverá usar a API REST do Tableau.

### Fluxo de trabalho do aplicativo conectado

#### Inserindo fluxos de trabalho

O diagrama abaixo ilustra como funciona a autenticação entre seu aplicativo externo (servidor Web e página da Web) e o aplicativo conectado do Tableau.

![Um diagrama que ilustra o fluxo de dados entre uma página da Web, um aplicativo externo e o Tableau.](/tableau/current/pt-br/online/pt-br/Img/connectedapp_how.png)

1. **O usuário visita a página da Web:** quando um usuário visita o conteúdo inserido em uma página da Web, ela envia uma solicitação GET ao seu aplicativo externo para recuperar o HTML dela.
2. **O aplicativo externo constrói um token de autenticação:** o aplicativo externo constrói um JWT, que contém um segredo do aplicativo conectado (consulte a Etapa 3 abaixo para requisitos JWT adicionais) e o escopo de acesso do usuário para o conteúdo inserido. O segredo é assinado pelo aplicativo externo e é usado para verificação do relacionamento de confiança em uma etapa posterior.
3. **O aplicativo externo responde com token de autenticação:** o aplicativo externo responde à página com o JWT na URL do conteúdo inserido chamado pela página da Web.
4. **A página da Web solicita conteúdo do Tableau**: com a tentativa de carregar o conteúdo inserido, a página da Web chama a URL do conteúdo inserido, que envia uma solicitação GET ao Tableau.
5. **O Tableau valida o token:** o Tableau recebe o JWT e verifica a relação de confiança com o aplicativo personalizado ao identificar o aplicativo externo e o segredo compartilhado usado no JWT. Em seguida, o Tableau cria uma sessão para o usuário. A sessão não apenas respeita os escopos de inserção definidos no JWT, mas também as restrições especificadas no aplicativo conectado, incluindo os domínios e projetos permitidos.
6. **O Tableau retorna o conteúdo com base no contexto de inserção restrito:** o conteúdo inserido carrega apenas quando a página está em um domínio permitido e o conteúdo é publicado em um projeto permitido (se aplicável). O usuário autenticado só pode interagir com o conteúdo inserido pelo escopo definido no JWT.

## Criar um aplicativo conectado

### Etapa 1: criar um aplicativo conectado

Crie um aplicativo conectado na página Configurações do Tableau Cloud.

1. Como um administrador de site, entre no Tableau Cloud.
2. No painel esquerdo, selecione Configurações > Aplicativos conectados.
3. Selecione a seta suspensa do botão Novo aplicativo conectado e selecione Confiança dieta.
4. Na caixa de diálogo Criar aplicativo conectado, faça _uma_ das seguintes ações:
    - Para _fluxos de trabalho de autorização da API REST (incluindo fluxos de trabalho da API de metadados que usam a API REST para autenticação)_, na caixa de texto Nome do aplicativo conectado, insira um nome para o aplicativo conectado e selecione o botão Criar.
        
        **Observação:** você pode ignorar o nível de acesso e a lista de permissões de domínio ao configurar um aplicativo conectado para autorização para API REST e API de metadados.
    - Para _inserir fluxos de trabalho_, faça o seguinte:
        1. Na caixa de texto Nome do aplicativo conectado, insira um nome para o aplicativo conectado.
        2. No menu suspenso Aplica-se a, selecione Todos os projetos ou Apenas um projeto para controlar quais exibições ou métricas podem ser inseridas. Se você selecionar a opção "Somente um projeto", selecione o projeto específico para o escopo. Para obter mais informações sobre essas duas opções, consulte [Nível de acesso (somente para inserir fluxos de trabalho)](#projects) .
            
            **Observações:** 
            
            - Em Outubro de 2023 (Tableau 2023.3), o Tableau descontinuou a capacidade de inserir métricas.
            - Em fevereiro de 2024 (Tableau 2024.1), você poderá especificar vários projetos usando a API REST do Tableau. Para obter mais informações, consulte os métodos [Criar aplicativo conectado](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_connected_app.htm#create_connectedapp) e [Atualizar aplicativo conectado](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_connected_app.htm#update_connectedapp) na Ajuda da API REST.
        3. Na lista de permissões de Domínio, especifique os domínios usando as regras descritas em [Formatação de domínio](#domain_formatting) abaixo para controlar onde as exibições ou métricas podem ser inseridas.
            
            **Importante:** recomendamos usar a lista de permissões de domínio como prática recomendada de segurança para garantir que o conteúdo do Tableau seja inserido apenas nos locais permitidos.
        4. Quando terminar, selecione o botão Criar.
            
            ![Um formulário para criar um aplicativo conectado, incluindo campos para nome do aplicativo, nível de acesso e lista de permissões de domínio.](/tableau/current/pt-br/online/pt-br/Img/connectedapp_create.png)
5. Ao lado do nome dos aplicativos conectados, selecione o menu de ações e Ativar. Por motivos de segurança, um aplicativo conectado é definido como desabilitado por padrão quando criado.
    
    ![Caixa de diálogo para habilitar, editar ou excluir aplicativos conectados.](/tableau/current/pt-br/online/pt-br/Img/connectedapp_action_menu.png)
6. Anote a ID do aplicativo conectado, também conhecido como ID do cliente, para usar na Etapa 3 abaixo.
    
    ![Seu ID de cliente e um botão "Copiar".](/tableau/current/pt-br/online/pt-br/Img/connectedapp_clientid.png)

### Etapa 2: gerar um segredo

Você pode gerar um total de dois segredos para cada aplicativo conectado. O segundo segredo pode ser usado para fins de rotação de segredos, para ajudar a proteger contra problemas se um segredo for comprometido.

1. Na página de detalhes do aplicativo conectado que você criou na Etapa 1, selecione Gerar novo segredo.
2. Anote a ID secreta e o valor secreto para usar na Etapa 3 abaixo.
    
    ![Data gerada, ID e valor de uma ação.](/tableau/current/pt-br/online/pt-br/Img/connectedapp_secret.png)

### Etapa 3: configurar o JWT

Depois de gerar um segredo, você deseja habilitar seu aplicativo externo para enviar um JWT válido. O JWT é um padrão usado para transferir informações com segurança entre duas partes. O JWT é assinado pelo seu aplicativo externo para enviar informações com segurança ao Tableau Cloud. O JWT faz referência ao aplicativo conectado, ao usuário para o qual a sessão está sendo gerada e ao nível de acesso que o usuário deve ter.

Um JWT válido inclui as seguintes informações:

- ID do aplicativo conectado, também conhecido como ID do cliente, da Etapa 1
- ID secreta e valor secreto gerado na Etapa 2
- Reivindicações registradas e cabeçalho:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Reivindicação</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nome</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Descrição ou valor obrigatório</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID secreta</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obrigatório (no cabeçalho). O identificador de chave secreto do aplicativo conectado.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Emissor</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obrigatório (no cabeçalho). URI de emissor exclusivo que identifica o aplicativo de conexão confiável e a chave de assinatura.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritmo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obrigatório (no cabeçalho). Algoritmo de assinatura JWT. Apenas HS256 é compatível.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Assunto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nome de usuário (endereço de e-mail)  do usuário autenticado do <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Público</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O valor deve ser: "<code>tableau</code>"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Data de validade</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Um JWT válido não deve ter expirado. O tempo de expiração (em UTC) do JWT deve estar dentro do período de validade máximo, que é de 10 minutos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code> "</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID do JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Necessário como uma declaração. A declaração JWT ID fornece um identificador exclusivo para o JWT e diferencia maiúsculas de minúsculas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code> "<p><b style="font-style: normal;">Importante:</b> não use "<code>scope</code>".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Escopo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para fluxos de <i>inserir pastas de trabalho</i>, os valores com suporte incluem:<p>"<code>tableau:views:embed</code> "<br>“<code>tableau:views:embed_authoring</code>” <br>"<code>tableau:metrics:embed</code>" (Descontinuado em outubro de 2023 (Tableau 2023.3))<br>“<code>tableau:ask_data:embed</code>” (Descontinuado em fevereiro de 2024 (Tableau 2024.1))</p><p><b>Observações:</b></p><ul><li>Os valores devem ser passados como um tipo de lista.</li><li>Para <code>tableau:views:embed</code> e <code>tableau:views:embed_authoring</code>, o escopo respeita as permissões dos usuários já configuradas no <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> e permite que eles interajam com as ferramentas na exibição inserida, se disponível na exibição original.</li><li>Recomendamos que o código de inserção exclua o parâmetro da barra de ferramentas. Para obter mais informações, consulte <a href="#known_issues" class="xref">Problemas conhecidos (somente para inserir fluxos de trabalho)</a> abaixo.</li></ul><p>Para <i>fluxos de trabalho de autorização da API REST</i>, consulte <a href="https://help.tableau.com/current/online/pt-br/connected_apps_scopes.htm#scopes" class="xref">Métodos da API REST que dão suporte à autorização JWT</a>.</p><p>Para <i>Fluxos de trabalho da API de metadados que usam a API REST para autenticação</i>, o único escopo aceito é <code>tableau:content:read</code>.</p><p>Para <i>fluxos de trabalho do VizQL Data Service que usam a API REST para autenticação</i>, o único escopo aceito é <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Acesso sob demanda - reivindicação (habilitar capacidade)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para <i>fluxos de trabalho inseridos</i> somente.<p>O valor deve ser "<code>true</code>", e um ou mais grupos do Tableau Cloud devem ser especificados (consulte a próxima linha). Para obter mais informações, incluindo pré-requisitos como a licença de Análise de incorporação ou Blocos do Viewer baseados em capacidade, consulte a página <a href="https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizar e controlar o acesso aos dados</a> na Ajuda da API de incorporação do Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Acesso sob demanda – reivindicação (especifique o nome do grupo)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para <i>fluxos de trabalho inseridos</i> somente.<p>O valor deve corresponder ao nome de um ou mais grupos no Tableau Cloud. Para obter mais informações, incluindo pré-requisitos como a licença de Análise de incorporação ou Blocos do Viewer baseados em capacidade, consulte a página <a href="https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizar e controlar o acesso aos dados</a> na Ajuda da API de incorporação do Tableau v3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Associação ao grupo dinâmica</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para <i>fluxos de trabalho inseridos</i> somente.<p>O valor deve corresponder ao nome de um ou mais grupos no Tableau Cloud. Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/to_add_users_groups.htm#assertions" class="xref">Associação dinâmica a grupos usando asserções</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Atributo do usuário)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Valores de atributo do usuário)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Para <i>fluxos de trabalho inseridos</i> somente.<p>Você pode incluir atributos de usuário no JWT. Em seguira, quando as funções de atributo do usuário são usadas no conteúdo inserido, o Tableau verifica o contexto do usuário autenticado e determina quais dados podem ser exibidos em tempo de execução.</p><p><b>Observações:</b></p><ul><li><p>Verifique a Ajuda <a href="https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Embedding API v3 do Tableau</a> para <i>problemas conhecidos</i> e <i>limitações</i> que podem afetar seu fluxo de trabalho.</p></li><li><p>Para que o atributo de usuário funcione, 1) você deve habilitar a configuração de <span class="uicontrol">Controle o acesso do usuário em fluxos de trabalho de autenticação</span> e 2) o autor do conteúdo deve criar uma <a href="https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm#user_attributes" target="_blank">função de atributo do usuário</a>.</p></li><li>Os atributos de usuário diferenciam letras maiúsculas de minúsculas.</li></ul></td></tr></tbody></table>

#### JWTs de exemplo

Aqui estão exemplos de JWTs nas linguagens Java e Python. Os exemplos Java e Python usam a biblioteca nimbus-jose-jwt e a biblioteca PyJWT, respectivamente.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Depois de configurar o JWT, quando o código for executado pelo aplicativo externo, ele gerará um token.

### Etapa 4: próximas etapas

#### Para inserir fluxos de trabalho

Após a configuração do JWT, você deve adicionar o código de inserção ao seu aplicativo externo. Certifique-se de incluir o JWT válido que você configurou na Etapa 3 acima no componente da Web chamado pelo aplicativo externo.

Para obter mais informações sobre como inserir conteúdo e recursos do Tableau compatíveis em fluxos de trabalho de inserção, consulte o seguinte:

- Insira conteúdo do Tableau usando a [API de incorporação do Tableau v3](https://help.tableau.com/current/api/embedding_api/en-us/index.html).
- Atributos do usuário para controle de acesso baseado em atributos (ABAC), acesso sob demanda e associação dinâmica de grupo, consulte [Personalizar e controlar o acesso a dados](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html) na API de incorporação do Tableau v3.
- Incorpore métricas, consulte o [tópico Incorporar métricas a páginas](https://help.tableau.com/current/pro/desktop/pt-br/embed_metrics.htm) da Web na Ajuda do Tableau. (Em Outubro de 2023 (Tableau 2023.3), o Tableau descontinuou a capacidade de incorporar métricas.)

**Observação:** para que os usuários se autentiquem com êxito, ao acessar o conteúdo incorporado, os navegadores devem ser configurados para permitir cookies de terceiros.

#### Para fluxos de trabalho de autorização da API REST

Após a configuração do JWT, você deve adicionar o JWT válido à solicitação de login da API REST para acesso autorizado. Para obter informações, consulte [Escopos de acesso para aplicativos conectados](https://help.tableau.com/current/online/pt-br/connected_apps_scopes.htm).

#### Para obter os fluxos de trabalho da API de metadados

Após a configuração do JWT, você deve adicionar o JWT válido à solicitação de login da API REST. Para obter informações, consulte [Escopos de acesso para aplicativos conectados](https://help.tableau.com/current/online/pt-br/connected_apps_scopes.htm).

#### Para tokens externos para fluxos de trabalho de SCIM

Após a configuração do JWT, você deve ter a autenticação SAML configurada e o recurso SCIM habilitado. Para obter mais informações, consulte [Configurar aplicativos conectados com confiança direta](#scim).

## Gerenciar um aplicativo conectado

A página de aplicativos conectados é onde você pode gerenciar todos os aplicativos conectados para o seu site. Você pode realizar tarefas como criar, excluir e desabilitar aplicativos conectados, bem como revogar ou gerar novos segredos se os segredos existentes tiverem sido comprometidos.

1. Como um administrador de site, entre no Tableau Cloud.
2. No painel esquerdo, selecione Configurações > Aplicativos conectados.
3. Marque a caixa de seleção ao lado do aplicativo conectado que deseja gerenciar e execute um ou mais dos seguintes procedimentos:
    
    - **Gere um novo segredo** de acordo com a linha do tempo de rotação especificada pelas políticas de segurança da sua organização. Para gerar um segredo adicional, clique no nome do aplicativo conectado e, em seguida, clique no botão Gerar novo segredo. Um aplicativo conectado pode ter no máximo dois segredos. Ambos os segredos podem estar ativos ao mesmo tempo, não expiram e permanecem válidos até serem excluídos.
    - **Revise os detalhes do aplicativo conectado** selecionando o nome do aplicativo conectado para ver quando o aplicativo conectado foi criado, seu ID, escopos de projeto e domínio e seus segredos.
    - **Altere o escopo ou domínio do projeto**, no menu Ações, selecione Editar. Faça as alterações e selecione Atualizar.
        
        **Observação:** se você alterar os escopos do projeto ou domínio e o conteúdo inserido não existir no novo projeto ou no novo domínio, a exibição ou métrica inserida não poderá ser exibida, e os usuários verão um erro ao acessar o conteúdo inserido.
    - **Exclua um segredo** selecionando o nome do aplicativo conectado. Na página do aplicativo conectado, clique em Ações ao lado do segredo e selecione Excluir. Na caixa de diálogo de confirmação, selecione Excluir novamente.
        
        **Observação:** se o segredo do aplicativo conectado estiver sendo usado por um aplicativo externo, a exibição ou métrica inserida não poderá ser exibida depois que o segredo for excluído. Para obter mais informações, consulte [Efeitos da desativação ou exclusão de um aplicativo conectado ou exclusão de um segredo](#effects) abaixo.
    - **Desative um aplicativo conectado**, no menu Ações, selecione Desativar. Se o aplicativo conectado estiver sendo usado por um aplicativo externo, um exibição ou métrica inserida não poderá ser exibida depois que o aplicativo conectado for desativado. Para obter mais informações, consulte [Efeitos da desativação ou exclusão de um aplicativo conectado ou exclusão de um segredo](#effects) abaixo.
    
    ![Um formulário que exibe dois códigos de cliente gerados aleatoriamente.](/tableau/current/pt-br/online/pt-br/Img/connectedapp_details.png)

### Efeitos da desativação ou exclusão de um aplicativo conectado ou exclusão de um segredo

Para exibir conteúdo inserido ao seu usuário ou ativar o acesso à API RES por meio de um aplicativo conectado, o aplicativo conectado deve ser ativado e seu segredo gerado. Se o aplicativo conectado estiver sendo usado em seu aplicativo externo e for desativado ou excluído, ou seu segredo excluído ou substituído, os usuários receberão um erro 403.

Para evitar esse problema, certifique-se de que o aplicativo de conexão esteja habilitado, e o JWT esteja usando o ID secreto e o valor corretos.

### Nível de acesso (somente para inserir fluxos de trabalho)

Você pode selecionar um dos dois tipos de projeto ao configurar o nível de acesso de um aplicativo conectado. O nível de acesso controla qual conteúdo pode ser inserido.

- **Todos os projetos:** esta opção permite que o conteúdo de todos os projetos seja inserido
- **Apenas um projeto:** esta opção permite que apenas o conteúdo do projeto especificado seja inserido. Se o projeto especificado contiver projetos aninhados, a inserção de conteúdo nesses projetos aninhados não será habilitada.

**Sobre vários projetos**

A partir de fevereiro de 2024 (Tableau 2024.1), você poderá habilitar o conteúdo em vários projetos para um aplicativo conectado usando somente a API REST do Tableau. Para especificar quais projetos, use as “IDs do projeto” nos métodos [Criar um aplicativo conectado](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_connected_app.htm#create_connectedapp) ou [Atualizar um aplicativo conectado](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Observação:** quando vários projetos são configurados para seu aplicativo conectado, o Tableau exibe **Vários projetos** para o nível de acesso do aplicativo conectado. Se você selecionar Apenas um projeto ou Todos os projetos e atualizar o aplicativo conectado, a opção “Vários projetos” não estará mais visível. Se precisar configurar o aplicativo conectado para vários projetos novamente, você deverá usar a API REST.

### Regras de lista de permissões de domínio (somente para inserir fluxos de trabalho)

A lista de permissões de domínio do aplicativo conectado permite que você restrinja o acesso ao conteúdo inserido do Tableau a todos os domínios ou alguns domínios; ou exclua alguns domínios ou bloqueie todos os domínios.

**Importante:** recomendamos usar a lista de permissões de domínio como prática recomendada de segurança para garantir que o conteúdo do Tableau seja inserido apenas nos locais permitidos.

#### Opções de domínio

Você pode selecionar uma das duas opções ao configurar a lista de permissões de domínio de um aplicativo conectado:

- **Todos os domínios:** como opção padrão, ela permite acesso irrestrito ao conteúdo inserido.
- **Apenas domínios específicos:** esta opção oferece a capacidade de reduzir o escopo do acesso ao conteúdo inserido. Se você usar esta opção, siga as regras de formatação especificadas na seção a seguir, [Formatação de domínio](#domain_formatting).

#### Formatação de domínio

Na caixa de texto da lista de domínios permitidos, você pode inserir um ou mais domínios usando os exemplos de formatação abaixo.

**Observação:** as regras de formatação de domínio também se aplicam ao usar os [métodos de Aplicativo conectado](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm) na API REST do Tableau.

Aqui estão alguns exemplos de formatação com base em cenários comuns:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Para especificar...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Exemplo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Acesso de inserção</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervalo de domínios</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O conteúdo inserido pode ser acessado em todos os subdomínios em myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todas as portas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O conteúdo inserido pode ser acessado de todas as portas em myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porta específica</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O conteúdo inserido pode ser acessado pela porta 8080 somente em myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Múltiplos domínios discretos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>O conteúdo inserido pode ser acessado em todos os três domínios.</p><p><b>Observação:</b> ao especificar vários domínios, digite cada domínio em uma nova linha ou separe os domínios com um espaço. Para a API REST, os domínios precisam ser separados por um espaço.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Somente tráfego seguro</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O conteúdo inserido pode ser acessado com segurança, independentemente do domínio.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tráfego seguro para todas as portas para vários domínios</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O conteúdo inserido pode ser acessado com segurança de todas as portas em todos os subdomínios em myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sem domínios</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[sem domínios]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">O acesso ao conteúdo inserido está bloqueado.</td></tr></tbody></table>

### Problemas conhecidos (somente para inserir fluxos de trabalho)

Existem alguns problemas conhecidos no uso de aplicativos conectados que serão abordados em uma versão futura.

- **Recursos da barra de ferramentas:** quando o conteúdo incorporado tem o parâmetro da barra de ferramentas definido, nem todos os recursos da barra de ferramentas funcionarão. Para contornar esse problema, recomendamos que você oculte o parâmetro da barra de ferramentas como no exemplo abaixo.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Fontes de dados publicadas:** as fontes de dados publicadas definidas como Solicitar usuário, para obter credenciais do banco de dados, não serão exibidas. Para contornar esse problema, se possível, recomendamos que os proprietários da fonte de dados incorporem suas credenciais de banco de dados.

- **Objetos Pergunte aos dados em painéis inseridos:** os objetos Pergunte aos dados em painéis inseridos não serão carregados. (Em Fevereiro de 2024 (Tableau 2024.1), o Tableau descontinuou o Pergunte aos dados.)
- **Métricas e listas de permissão de domínio:** as visualizações de métricas inseridas serão exibidas apesar das restrições de acesso que podem ser especificadas nas listas de permissão de domínio dos aplicativos conectados. **Observação:** os dados de métricas acessados em barras de ferramentas de exibições inseridas funcionarão conforme o esperado. (Em Outubro de 2023 (Tableau 2023.3), o Tableau retirou a capacidade de incorporar métricas.)

## Solução de problemas

Você pode consultar [Solução de problemas de aplicativos conectados- Confiança direta](https://help.tableau.com/current/online/pt-br/connected_apps_troubleshoot.htm) para erros que podem estar associados ao aplicativo conectado e etapas de solução de problemas sugeridas.