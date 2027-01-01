---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 29c15066c8c4e47935045e3adf43847f7993fc1b92ce59e5c5d47bf5567118b3
title: Padrões de proteção de dados
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/trust-data-protection-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust-data-protection-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: eb67f8dda4153f53b734a272c1d4d855e97df4a6674e77555c73158751df5936
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Padrões de proteção de dados

<br>

Saiba mais sobre Well-Architected [Trust](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust.html) → [Proteção de dados e privacidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust.html#data-protection-and-privacy)

## Classificação de dados

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| Esquema de classificação de dados | ✅ Esquema de classificação documentado com níveis (público, interno, confidencial, restrito)<br>✅ Exemplos de negócios fornecidos para cada nível de classificação<br>✅ Esquema de classificação alinhado a obrigações regulatórias (HIPAA, PCI DSS, GDPR)<br>✅ Modeladores de dados treinados para aplicar a classificação de modo consistente durante o design<br>✅ Novos campos classificados como parte do processo de modelagem de dados, não retroativamente |
| Classificação em nível de campo | ✅ Classificação aplicada no nível do campo, não apenas no nível do objeto<br>✅ Campos em um único objeto podem ter classificações diferentes<br>✅ A segurança em nível de campo reflete as distinções de classificação<br>✅ Dados não classificados usam como padrão o nível mais alto de proteção adequado<br>✅ Classificação gera controles de proteção (criptografia, acesso, retenção) |
| Objetos e campos personalizados | ✅ Todos os objetos personalizados têm classificação de dados documentada<br>✅ Campos confidenciais (salário, SSN, PHI, dados de pagamento) classificados como Confidencial ou Restrito<br>✅ Campos públicos (nome da empresa, site da Web) documentados como públicos<br>✅ Metadados de classificação capturados nas descrições de campo<br>✅ Classificação revisada durante revisões de código e ARB |
| Objetos padrão | ✅ Campos de objeto padrão avaliados em relação ao esquema de classificação<br>✅ Shield Platform Encryption ativado para campos padrão restritos<br>✅ Segurança em nível de campo aplicada a campos padrão confidenciais<br>✅ Relatórios e modos de exibição de lista filtrados para evitar a exposição de campos padrão confidenciais |
| Dados de integração | ✅ Dados fluindo por integrações classificadas antes da implementação<br>✅ Sensibilidade de dados do sistema externo avaliada e documentada<br>✅ Pontos de extremidade de integração que lidam com autenticação baseada em certificado de uso de dados restrito<br>✅ Classificação de dados preservada entre limites do sistema |
| Mapeamento de conformidade | ✅ Campos PHI HIPAA identificados e marcados como Restrito<br>✅ Dados do titular do cartão PCI evitados no Salesforce quando possível, tokenizados por meio do gateway de pagamento para redução de escopo; quando precisarem ser armazenados, use Campos personalizados criptografados sob controles PCI DSS<br>✅ Dados pessoais do GDPR identificados e sujeitos a controles de privacidade<br>✅ Dados financeiros SOX classificados e sujeitos à segregação de tarefas |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| Proteção uniforme | ⚡️ A mesma proteção aplicada a todos os campos independentemente da sensibilidade<br>Dados de baixo valor sobreprotegidos (gastando recursos) enquanto dados de alto valor estão subprotegidos<br>⚡️ Informações públicas da empresa tratadas da mesma forma que dados de cartão de pagamento ou PHI<br>⚡️ Cada campo criptografado "apenas para ser seguro" sem justificativa de classificação |
| Classificação retroativa | Dados classificados após a implantação na produção<br>Dados confidenciais descobertos por meio de auditorias de conformidade, em vez de análises de design<br>Dados classificados apenas após incidentes de segurança<br>⚡️ "Descobriremos a classificação mais tarde" é o padrão durante o desenvolvimento |
| Classificação apenas no nível do objeto | ⚡️ Objetos inteiros classificados uniformemente quando os campos têm sensibilidade diferente<br>⚡️ Acesso em nível de objeto concedido sem segurança em nível de campo para campos confidenciais<br>⚡️ Presume-se que todos os campos nos objetos Conta ou Contato tenham a mesma classificação<br>Permissões de objeto usadas como o único controle de acesso para objetos de sensibilidade mista |
| Knowledge tribal | ⚡️ Classificação indocumentada, existente apenas no Knowledge de pessoas-chave<br>⚡️ Os desenvolvedores dependem de "apenas saber" quais campos são confidenciais<br>⚡️ Nenhum esquema de classificação escrito está acessível a todos os modeladores de dados<br>⚡️ Novos membros da equipe integrados sem treinamento de classificação |

## Criptografia

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| Criptografia em repouso | ✅ Todos os dados criptografados no nível da infraestrutura por meio do Hyperforce<br>✅ Shield Platform Encryption ativado para dados restritos<br>✅ Esquema de criptografia (probabilístico, determinístico, determinístico com diferenciação de maiúsculas e minúsculas) selecionado com base nos requisitos de consulta e exclusividade<br>✅ Compromissos de criptografia avaliados durante o design do modelo de dados |
| Estratégia da Shield Platform Encryption | ✅ Criptografia probabilística usada para a maioria dos campos Restrito (suporta todas as operações de consulta)<br>✅ Criptografia determinística usada para campos que exigem cláusulas WHERE de correspondência exata ou exclusividade<br>✅ Determinística com diferenciação de maiúsculas e minúsculas usada quando a distinção de maiúsculas e minúsculas é importante para a lógica de negócios<br>✅ Comportamento de campo criptografado testado antes da implementação de produção<br>✅ Referências de campo de fórmula a campos criptografados tratados adequadamente (movido para o Apex se necessário) |
| Gerenciamento de chaves | ✅ Procedimentos de rotação de chave documentados e automatizados<br>✅ Cenários de destruição-chave testados durante exercícios de recuperação de desastres<br>✅ Chaves gerenciadas pelo cliente (BYOK) avaliadas quanto à conformidade exigindo controle de chave explícito<br>✅ Principais procedimentos de revogação documentados<br>✅ Ciclo de vida da chave de criptografia gerenciado de acordo com os requisitos de conformidade |
| Criptografia em trânsito | ✅ TLS 1.2 ou superior exigido para todas as integrações<br>✅ Autenticação mútua baseada em certificado para integrações que lidam com dados restritos<br>✅ Cabeçalhos HSTS configurados para sites do Experience Cloud para evitar downgrade de protocolo<br>✅ Expiração do certificado TLS monitorada e renovação automatizada configurada<br>✅ Criptografia fraca e protocolos desabilitados |
| Código e configuração | ✅ Credenciais nunca integradas a códigos, arquivos de configuração ou controle de versão<br>✅ Credenciais nomeadas e credenciais externas usadas para gerenciar a autenticação centralmente<br>✅ Recursos de rotação de credenciais integrados à arquitetura<br>✅ Autenticação abstrata de credenciais nomeadas do código, habilitando atualizações sem alterações de código |
| Pacotes do AppExchange | ✅ Requisitos de segurança do pacote avaliados antes da instalação<br>✅ Campos criptografados acessíveis a pacotes apenas quando justificados pela empresa<br>✅ Padrões de acesso a dados do pacote monitorados por meio do Monitoramento de evento<br>✅ Pacotes que exigem acesso a dados restritos sujeitos a revisão aprimorada |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| Criptografia sem avaliação | ⚡️ Criptografia probabilística habilitada em todos os campos sem teste<br>⚡️ Relatórios críticos encontrados na produção falharam porque os campos criptografados não podem ser agregados<br>Criptografia habilitada em fontes de campo de fórmula sem entender o impacto<br>Campos usados em consultas SOQL LIKE criptografados sem alternar para criptografia determinística |
| Credenciais integradas | Credenciais integradas em código, configurações personalizadas ou controle de versão<br>Chaves de API, senhas e certificados embutidos em código em classes do Apex<br>⚡️ Credenciais confirmadas em repositórios de controle de código-fonte<br>Credenciais armazenadas em metadados personalizados ou configurações personalizadas sem criptografia |
| Protocolos fracos ou legados | ⚡️ TLS 1.0 ou 1.1 aceito (descontinuado e vulnerável)<br>Fluxo do OAuth de nome de usuário e senha permitido quando o portador JWT está disponível<br>Certificados autoassinados aceitos em integrações de produção<br>⚡️ Validação de certificado desabilitada "para que a integração funcione" |
| Sem gerenciamento de chave | ⚡️ Shield Platform Encryption ativado sem procedimentos de rotação de chave<br>⚡️ Nenhum cenário de destruição de chave documentado<br>⚡️ Chaves padrão usadas sem avaliar a conformidade de chaves gerenciadas pelo cliente<br>⚡️ Procedimentos de revogação e rotação de chave nunca testados |
| Sobre-criptografia | Dados de classificação pública ou interna criptografados, adicionando custo sem benefício<br>⚡️ Shield Platform Encryption ativado em todos os campos, criando complexidade desnecessária<br>⚡️ BYOK usado quando a conformidade não o exige (adiciona sobrecarga operacional)<br>Criptografia obrigatória quando a classificação de dados não justificar isso |

## Mascaramento de dados

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| Estratégia de sandbox | ✅ Dados restritos nunca entram em ambientes de desenvolvimento ou teste<br>✅ Cópia de sandbox parcial exclui objetos e campos restritos<br>✅ Modelos de sandbox definem quais objetos e campos incluir por tipo de ambiente<br>✅ Data Mask configurado para sandboxes que exigem dados semelhantes a produção |
| Regras do Data Mask | ✅ Regras do Data Mask ofuscam campos confidenciais enquanto preservam as características dos dados<br>✅ Os padrões mantêm a integridade referencial (a mesma entrada produz a mesma saída mascarada)<br>✅ Endereços de email mascarados, mas permanecem em formato válido para teste<br>✅ Números de telefone mascarados, mas permanecem em formato válido<br>✅ Datas alternadas consistentemente mantendo relacionamentos relativos<br>✅ Campos numéricos aleatórios dentro de intervalos realistas |
| Dados sintéticos | ✅ Ambientes de desenvolvimento usam geração de dados sintéticos<br>✅ Dados sintéticos têm características realistas que permitem testes eficientes<br>✅ Nenhum dado de produção é necessário para desenvolvimento<br>✅ Geração de dados de teste automatizada em pipelines de desenvolvimento |
| Ambientes não de produção | ✅ Dados de produção nunca copiados para organizações de desenvolvedor pessoais<br>✅ Captura de tela e demonstrações usam dados mascarados ou sintéticos<br>✅ Os ambientes de treinamento usam dados sintéticos ou dados de produção altamente mascarados<br>✅ Acesso do prestador de serviço e do fornecedor a dados não de produção restrito à classificação Somente uso comercial |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| Dados de produção em sandboxes | ⚡️ Sandboxes completos atualizados com dados de produção desmascarados para desenvolvimento<br>Dados restritos copiados para sandboxes do desenvolvedor para conveniência<br>⚡️ Desenvolvedores concederam acesso amplo a sandboxes de dados de produção<br>Sandboxes atualizados com dados confidenciais "porque o teste é mais fácil com dados reais" |
| Sem dados sintéticos | Dados de produção baseados apenas em todos os testes<br>⚡️ Sem geração de dados sintéticos para ambientes de desenvolvimento<br>⚡️ Presume-se que "Precisamos de dados reais" sem avaliar alternativas sintéticas<br>Dados de teste manuais criados quando a geração pode ser automatizada |

## Privacidade por design

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| Minimizar dados | ✅ Apenas dados necessários para fins comerciais declarados coletados<br>✅ Cada adição de campo contestada com "Qual decisão arquitetônica exige esses dados?"<br>✅ Dados que não atendem mais ao propósito da coleção removidos<br>✅ Campos opcionais claramente marcados e não obrigatórios sem justificativa comercial<br>✅ Retenção de dados históricos alinhada à base legal, não "manter tudo para sempre" |
| Limitação de finalidade | ✅ Conjuntos de permissões restringem o acesso a dados com base no propósito da função de trabalho<br>✅ Os usuários de marketing não podem acessar detalhes do caso de suporte sem justificativa documentada<br>✅ Os usuários de vendas não podem acessar históricos de atendimento ao cliente, a menos que o trabalho exija isso<br>✅ O acesso a dados multifuncionais requer aprovação e monitoramento explícitos<br>✅ Propósito do acesso a dados documentado nas descrições do conjunto de permissões |
| Gerenciamento de consentimento | ✅ Consentimento capturado no nível individual para marketing, análise, processamento opcional<br>✅ O consentimento é granular (específico da finalidade), não binário<br>✅ Fluxos de trabalho de retirada de consentimento se propagam entre sistemas integrados<br>✅ Decisões de consentimento rastreadas com carimbo de data e hora, versão e mecanismo<br>✅ Interface do usuário de consentimento explica claramente ao que o usuário está consentindo |
| Direitos de sujeito de dados | ✅ Fluxos de trabalho de solicitação de acesso fornecem cópias de dados dentro do prazo definido pela regulamentação reguladora para sua implantação<br>✅ Fluxos de trabalho de correção corrigem imprecisões com a trilha de auditoria<br>✅ Fluxos de trabalho de exclusão excluem dados quando permitido legalmente (considerando obrigações de retenção)<br>✅ Fluxos de trabalho de portabilidade exportam dados em formato legível por máquina<br>✅ Fluxos de trabalho de direitos de sujeito de dados testados regularmente para validar linhas do tempo<br>✅ Automação de fluxo de trabalho garante que as linhas do tempo regulatórias sejam atendidas de modo consistente |
| Controles de privacidade | ✅ Controles de privacidade impostos tecnicamente, não apenas por meio da política<br>✅ Regras de compartilhamento implementam a limitação de finalidade<br>✅ A segurança em nível de campo protege atributos confidenciais<br>✅ Trilhas de auditoria capturam eventos relevantes para privacidade<br>✅ Controles de privacidade validados em pipelines CI/CD |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| Coletar tudo | ⚡️ Abordagem "Coletar todos os dados possíveis, talvez precisemos dele algum dia"<br>Campos adicionados sem finalidade de negócio documentada<br>Dados mantidos indefinidamente sem justificativa de retenção<br>Dados opcionais coletados tornando campos obrigatórios |
| Consentimento entre blocos | ⚡️ Consentimento único "concordo com os termos" para todos os fins<br>⚡️ Consentimento de marketing combinado à entrega de serviço em uma única caixa de seleção<br>⚡️ Consentimento feito com tudo ou nada quando as finalidades são separáveis<br>⚡️ Consentimento enterrado em termos e condições de 20 páginas |
| Apólice sem imposição | ⚡️ Política de privacidade descreve práticas ideais que não são aplicadas tecnicamente<br>⚡️ Treinamento do usuário baseado em para evitar acesso a dados impróprio<br>Princípios de privacidade documentados sem implementar controles técnicos<br>Presume-se a conformidade da política sem monitoramento e validação |
| Solicitações manuais de sujeito de dados | ⚡️ Solicitações de GDPR/CCPA processadas por meio de pedidos de TI manuais que levam meses<br>⚡️ Nenhum procedimento documentado para acesso, correção, exclusão e portabilidade<br>⚡️ A janela de solicitação e conclusão que os regulamentos reguladores definem para sua implementação estão ausentes<br>⚡️ Fluxos de trabalho de solicitação encontrados durante auditorias não existem |
| Compartilhamento de dados excessivo | ⚡️ Acesso a dados amplo concedido entre departamentos sem justificativa de finalidade<br>⚡️ O Marketing permitiu acesso aos detalhes do caso de suporte<br>⚡️ Vendas permitiram acesso a históricos de atendimento ao cliente sem necessidade documentada<br>⚡️ Leitura/Gravação pública OWD usada para objetos que contêm dados pessoais |

## Residência de dados

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| Implantação regional do Hyperforce | ✅ Organização provisionada na região do Hyperforce que atende aos requisitos de residência de dados<br>✅ O armazenamento e o processamento de dados ocorrem dentro dos limites geográficos necessários<br>✅ Requisitos regionais documentados e validados antes do provisionamento<br>✅ Requisitos de várias regiões tratados por meio da arquitetura de várias organizações, quando necessário |
| Mapeamento de fluxo de dados | ✅ O fluxo de dados mapeia o documento em que os dados são originados, transitados e residem<br>✅ Transferências de dados no exterior identificadas e avaliadas em relação às normas<br>✅ Cláusulas contratuais padrão ou regras corporativas vinculantes para transferências internacionais<br>✅ Caminhos de trânsito de dados avaliados quanto à conformidade de residência, não apenas local de armazenamento |
| Escopo de residência de dados | ✅ Local de armazenamento de dados (qual região do Hyperforce)<br>✅ Local de processamento de dados (compute regiões)<br>✅ Local de armazenamento de backup<br>✅ Local de armazenamento da trilha de registro e auditoria<br>✅ Caminhos de trânsito de integração avaliados para movimentação de dados entre países |
| Arquitetura de várias organizações | ✅ Arquitetura de várias organizações usada quando os requisitos regulatórios não podem ser atendidos em uma só organização<br>✅ Cada organização provisionada na região apropriada para seus dados<br>✅ Os padrões de integração respeitam as restrições de residência de dados<br>✅ Compromissos de complexidade operacional documentados em ADRs |
| Validação de conformidade | ✅ Requisitos de residência de dados documentados por jurisdição<br>✅ Seleção de região do Hyperforce validada em relação aos requisitos antes do provisionamento<br>✅ Auditorias periódicas confirmam que os dados permanecem dentro dos limites obrigatórios<br>✅ Alterações nas normas de residência acionam a revisão da arquitetura |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| Supervisão de residência | Violações de residência de dados descobertas durante auditorias de conformidade<br>⚡️ Organizações provisionadas sem avaliar os requisitos regionais<br>⚡️ Presume-se que "nuvem é nuvem" sem considerar as normas de localização de dados<br>⚡️ Jurisdições adicionadas sem revisar obrigações de residência |
| Trânsito ignorando a residência | ⚡️ Apenas o local de armazenamento considerado enquanto os caminhos de trânsito são ignorados<br>⚡️ Dados roteados por regiões fora dos limites de conformidade<br>⚡️ middleware de integração usado em regiões sem conformidade<br>⚡️ Backups armazenados em regiões diferentes dos dados primários |
| Multiorganização desnecessária | ⚡️ Arquitetura de várias organizações usada quando uma única organização com regiões do Hyperforce é suficiente<br>⚡️ Complexidade operacional, custos de licenciamento e sobrecarga de integração multiplicados sem necessidade regulatória<br>⚡️ Multi-organização implementada "apenas para ser segura" sem um requisito de conformidade específico<br>⚡️ Multiorganização usada por padrão quando a classificação de dados e os controles de acesso são suficientes |
