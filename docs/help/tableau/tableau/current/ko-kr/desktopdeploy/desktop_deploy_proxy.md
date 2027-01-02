---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1726b62937c2ee3ddfb17ba5861c17ed005604fa4055356dc9f34b5aee7f85c8
title: 필요한 주소, 프록시 및 포트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_proxy.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be4fd5eb2e7cee05a91652c16809a585d7eda5648a19b0c3813daa94e1cd3030
description: Reference of required internet addresses, proxies, and ports for Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필요한 주소, 프록시 및 포트

Tableau에서는 공통 포트(80 및 443)를 사용하여 인터넷에 요청을 수행합니다. 대부분의 경우 Tableau Desktop 또는 Tableau Prep Builder를 설치하는 컴퓨터와 해당 컴퓨터에서 실행되는 네트워크를 미리 구성하여 필요한 액세스를 허용해야 합니다.

Tableau 버전 2023.1부터 Tableau Desktop, Tableau Server 및 Tableau Prep Builder를 포함한 Tableau 제품은 IPv6 환경에서의 배포를 지원합니다.

## 인터넷 주소 요구 사항

Tableau가 인터넷에 직접 액세스할 수 없는 경우 Tableau가 설치되어 있는 컴퓨터의 프록시 서버와 네트워크 방화벽(있는 경우)에서 다음 표에 나와 있는 도메인이 허용되었는지 확인하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 206px;"><col></colgroup><tbody><tr><th>제품/구성 요소</th><th>인터넷 액세스 요구 사항</th></tr><tr><td>통합 문서 및 데이터 원본을 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에 게시하려면</td><td><ul><li><code>*online.tableau.com</code></li><li><code>sso.online.tableau.com</code></li></ul></td></tr><tr><td>Tableau Cloud<br>브라우저 액세스</td><td><ul><li><code> *.tableau.com</code></li><li><code> *online.tableau.com</code></li><li><code>mapsconfig.tableau.com</code></li><li><code>api.mapbox.com</code></li><li><code> *.cloudfront.net</code>(Amazon Web Service의 CDN)</li><li>(선택 사항) <code>*.nr-data.net</code> 및 <code>*.newrelic.com</code>(New Relic의 앱 모니터링)</li></ul><p><b>참고:</b> 2024년 8월부터 2025년 3월까지 Tableau Cloud 사이트가 Salesforce의 <a href="https://help.salesforce.com/s/articleView?id=000388902&amp;type=1" target="_blank">Hyperforce</a>로 마이그레이션되었습니다. 마이그레이션으로 인해 <code>*.akamai</code> CDN은 더 이상 지원되지 않습니다.</p></td></tr><tr><td><p>다음 URL의 로그인 화면:</p><ul><li>login.salesforce.com</li><li>test.salesforce.com</li><li>&lt;인스턴스&gt;.salesforce.com</li><li>사용자 지정 로그인 페이지가 없는 <i>내 도메인 URL</i>(예: norns.my.salesforce.com)</li></ul></td><td><p>이러한 도메인은 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 Tableau Cloud로 SSO를 수행할 때와 같이, 로그인 화면의 오른쪽 프레임에 콘텐츠를 표시하는 데 사용됩니다. <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&amp;type=5" alt="Salesforce required domains">이러한 도메인을 허용하지</a> 않으면 사용자 지정되지 않은 로그인 페이지의 오른쪽에 페이지 로드 오류가 표시될 수 있습니다.</p><ul><li>*.sfdcstatic.com</li><li>secure.eloqua.com</li><li>*.google.com</li><li>*.doubleclick.net</li><li>www.facebook.com</li><li>*.google-analytics.com</li></ul></td></tr><tr><td>맵</td><td>Tableau 2019.2 이상:<ul><li><code>mapsconfig.tableau.com</code></li><li><code>api.mapbox.com</code></li></ul><p>Tableau 2019.1 이하:</p><ul><li><code>maps.tableausoftware.com</code></li></ul><p><b>참고</b>:&nbsp;Tableau 9.1부터 Tableau 맵은 포트 443의 SSL 연결을 사용합니다.</p></td></tr><tr><td>New Relic의 웹 분석 플랫폼에 대한 앱 모니터링</td><td><ul><li><code>*.nr-data.net</code></li><li><code>*.newrelic.com</code></li></ul></td></tr><tr><td>라이선스 및 인증서 검증</td><td>제품 키 활성화, 제품 등록, Tableau Cloud에 로그인할 때 사용됩니다. <ul><li><p>atr.licensing.tableau.com:443</p></li><li><p>licensing.tableau.com:443</p></li><li><p>register.tableau.com:443</p></li><li><p>o.ss2.us</p></li><li><p>s.ss2.us</p></li><li><p>crt.rootca1.amazontrust.com</p></li><li><p>crt.sca1b.amazontrust.com</p></li><li><p>crt.sca0a.amazontrust.com</p></li><li><p>crt.sca1a.amazontrust.com</p></li><li><p>crt.sca2a.amazontrust.com</p></li><li><p>crt.sca3a.amazontrust.com</p></li><li><p>crt.sca4a.amazontrust.com</p></li><li><p>*.digicert.com</p></li><li><p>ocsp.*.amazontrust.com</p></li><li><p>crl.*.amazontrust.com</p></li><li><p>crt.rootg2.amazontrust.com</p></li></ul><p>위 도메인에 대한 요청은 포트 80 또는 443을 사용할 수 있습니다. 포트 80은 인증서 유효성 검사(해지, 인증서 체인 등)에 사용됩니다. 포트 443은 SSL 연결에 사용됩니다.</p><p>인증서 해지 정보를 위해  <code> ocsp.*.amazontrust.com</code> 및 <code>crl.*.amazontrust.com</code> 도메인에 대한 요청은 Amazon에서 관리합니다. 자세한 내용은 <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html" target="_blank">ACM 인증서 특성</a>을 참조하십시오. Tableau를 실행하는 컴퓨터의 인증서 신뢰 저장소에 Amazon 루트 인증서를 설치하는 것이 좋습니다. Amazon 루트 인증서를 다운로드하고 설치하려면 Amazon Trust Services 웹사이트에서 <a href="https://www.amazontrust.com/repository/#cas" target="_blank">인증 기관(영문)</a>을 참조하십시오.</p></td></tr><tr><td>충돌 로그</td><td><ul><li><code>report-issue.tableau.com</code></li><li><p><code>crash-artifacts-747369.s3.amazonaws.com</code></p></li><li><p><code>s3-us-west-2-w.amazonaws.com</code></p></li><li><p><code>s3-w-a.us-west-2.amazonaws.com</code></p></li></ul></td></tr><tr><td>Tableau Prep Builder 활성화 및 실행</td><td>보안 웹 프록시가 구성된 경우 Tableau Prep Builder를 활성화하고 실행하려면:<ul><li><p><b>Windows</b>: LAN(Local Area Network) 설정에서 <span class="uicontrol">로컬 주소에 프록시 서버 사용 안 함</span>을 선택합니다.</p></li><li><p><b>MacOS</b>: <span class="uicontrol">프록시</span> 탭에서 제외된 로컬 호스트 목록에 IP 주소 <code>127.0.0.1</code>을 추가합니다. 자세한 내용은 MacOS 사용자 가이드에서 <a href="https://support.apple.com/guide/mac-help/enter-proxy-server-settings-on-mac-mchlp2591/mac" target="_blank">Bypassing proxy settings(프록시 설정 우회)</a>를 참조하십시오.</p></li></ul></td></tr><tr><td>등록</td><td><p>Tableau Prep Builder를 등록하는 데 필요합니다.</p><ul><li><code>register.tableau.com:443</code></li><li><code>tableau.com:443</code></li></ul></td></tr><tr><td>더 알아보기 창(옵션)</td><td><ul><li><code>https://www.tableau.com</code></li><li><code>www.google-analytics.com</code></li><li><code>js-agent.newrelic.com</code></li><li><code>img.en25.com</code></li><li><code>galleryapi.tableau.com</code></li></ul><p>이러한 웹 사이트에 액세스할 수 없는 경우 더 알아보기 창이 홈 페이지에 올바로 표시되지 않습니다. 액세스하는 도중에 연결이 끊기면 창의 링크 연결이 끊깁니다.</p></td></tr><tr><td>제품 업데이트</td><td><code>https://downloads.tableau.com</code><p>도움말 메뉴에서 "자동 제품 업데이트 사용"을 선택한 경우 시작하는 동안 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>이 downloads.tableau.com에 연결됩니다.</p></td></tr><tr><td>Salesforce MFA와 Tableau 인증</td><td><ul><li><code>*.salesforce.com</code></li><li><code>id.tableau.com</code></li><li><code>identity.idp.tableau.com</code></li></ul><p>사이트에서 Tableau 인증과 MFA(다단계 인증)을 사용(<span class="uicontrol">Tableau 및 MFA</span>)하고 환경에서 클라이언트가 다른 필수 서비스에 액세스하지 못하도록 하는 프록시를 사용 중인 경우에 사용합니다. <a href="https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm#safelist" target="_blank">데이터 공급자 권한 부여를 위한 Tableau Cloud IP 주소</a>를 참조하십시오.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td><td><code>public.tableau.com: 443</code></td></tr><tr><td>Tableau Exchange</td><td><p>Tableau Exchange의 액셀러레이터 및 대시보드 확장 프로그램 목록을 표시하려면 필요합니다.</p><ul><li><code>exchange.tableau.com</code></li><li><code>extensiongallery.tableau.com</code></li></ul><p>액셀러레이터에 데이터 매퍼를 사용해야 합니다.</p><ul><li><code>data-mapper.tableau.com</code></li></ul></td></tr><tr><td>Tableau Bridge</td><td><a href="https://help.tableau.com/current/online/ko-kr/to_bridge_security.htm#optional-forward-proxy-filtering">선택적 정방향 프록시 필터링</a>을 참조하십시오.</td></tr><tr><td>Tableau 확장 프로그램</td><td><p>샌드박스가 적용된 대시보드 확장 프로그램을 사용하려면 다음이 필요합니다.</p><p><code>extensions.tableauusercontent.com: 443</code></p><p>Tableau에서 제작한 확장 프로그램을 사용하려면 다음이 필요합니다.</p><p><code>tableau-extensions.tableauusercontent.com: 443</code></p><p>파트너가 작성한 Tableau의 신뢰할 수 있는 확장 프로그램을 사용하려면 다음이 필요합니다.</p><p><code>partner-extensions.tableauusercontent.com: 443</code></p><p>자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/dashboard_extensions_server.htm" target="_blank">Tableau Server에서 대시보드 및 비주얼리제이션 확장 프로그램 관리</a>를 참조하십시오.</p></td></tr></tbody></table>

## 프록시 환경 지원

Tableau Prep Builder는 인증 역방향 프록시가 서버 프런트에 있는 서버에 연결할 수 없습니다. 모든 인증은 Tableau Server 또는 Tableau Cloud을 통해 수행되어야 합니다. 또한 Tableau Prep Builder는 인증이 필요한 정방향 프록시를 지원하지 않습니다. IT 팀과 협력하여 인증 없이 프록시를 통해 Tableau Server 또는 Tableau Cloud에 대한 액세스를 허용하십시오. Tableau Server의 프록시 구성에 대한 자세한 내용은 [Tableau Server의 프록시 구성](https://help.tableau.com/current/server/ko-kr/proxy.htm)을 참조하십시오.[](https://help.tableau.com/current/server/ko-kr/proxy.htm)

## 맵

맵 도메인 또는 포트가 차단된 경우 대신 오프라인 맵을 사용할 수 있습니다. 자세한 내용은 Tableau 도움말에서 [배경 맵 선택](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#maps_mapsources.htm)을 참조하십시오.

## 충돌 로그

예측하지 못한 상황이 발생한 Tableau Desktop이 예기치 않게 종료될 수 있습니다. 충돌이 발생하면 Tableau 엔지니어가 문제를 쉽게 디버깅할 수 있도록 자세한 정보를 캡처하기 위해 로그 파일 및 덤프 파일이 생성됩니다. 다음번에 Tableau Desktop을 열면 로그 및 덤프 파일을 자동으로 업로드하는 옵션이 사용자에게 나타납니다.

그러나 데이터 개인 정보 보호 규정이 적용되는 조직에서 근무하는 경우에는 사용자가 로그 및 덤프 파일을 업로드하지 못하도록 지정할 수 있습니다. 이러한 상황에서는 장애 업로드 메시지가 표시되지 않도록 설정할 수 있습니다. 사용자에게 장애 업로드 메시지가 표시되지 않도록 설정하는 방법에 대한 자세한 내용은 [설치 후 설치 설정 변경](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm)을 참조하십시오.

## 인터넷 액세스 테스트

방화벽 및 프록시 설정이 올바르게 구성되어 있는지, 컴퓨터에 Tableau에 필요한 인터넷 액세스 권한이 있는지 여부를 테스트하려면 Tableau Desktop이 설치되어 있는 컴퓨터에서 다음 링크로 이동해 보십시오.

- [Tableau Map Server Json(영문)](https://mapsconfig.tableau.com/v1/config.json)
- [Mapbox Json(영문)](https://api.mapbox.com/)

구성이 작동하는 경우 이러한 링크는 json 파일을 다운로드하라는 메시지를 표시합니다. 하지만 다운로드 메시지가 표시되지 않거나 수동으로 사용자 자격 증명을 입력해야만 테스트가 통과하는 경우 네트워크 설정을 변경해야 하며, 그렇지 않으면 사용자가 오프라인으로 작업해야 합니다.

## 오프라인으로 작업(Tableau Desktop)

회사 관리자나 IT 관리자가 Tableau가 필요한 사이트에 액세스할 수 있도록 웹 프록시 또는 방화벽 구성 설정을 변경할 수 없는 경우에도 사용자가 오프라인에서 Tableau를 사용할 수 있습니다. 오프라인으로 Tableau를 사용하는 것은 관리자가 오프라인 프로세스를 사용하여 제품 활성화를 수행하고 사용자가 맵이 필요한 비주얼리제이션에서 오프라인 맵을 사용해야 한다는 의미입니다.

- 오프라인으로 Tableau를 활성화하는 방법에 대한 자세한 내용은 [오프라인으로 제품 활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_activate_license.htm#offline)를 참조하십시오.
- 오프라인 맵 사용에 대한 자세한 내용은 Tableau 도움말에서 [배경 맵 선택](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#maps_mapsources.htm)을 참조하십시오.