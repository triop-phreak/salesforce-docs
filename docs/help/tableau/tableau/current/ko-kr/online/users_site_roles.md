---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa19cd4ad0058ba91771ca770fc2e2bce2e151d390e5786994477d24d963c3d0
title: 사용자의 사이트 역할 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/ko-kr/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb8888c075ac7dac6daf1b547f3dea043c6ce6331d966f88ca5519772d11e6f9
description: Set users' site roles to determine their level of access on a site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자의 사이트 역할 설정

Tableau Cloud의 사이트에 사용자를 추가할 때 사용자의 라이선스 유형과 관계없이 사용자에게 _사이트 역할_을 적용해야 합니다. 사이트 역할은 사용자가 사이트에서 가질 수 있는 최대 액세스 수준을 나타냅니다. 콘텐츠 사용 권한과 함께, 사이트 역할은 콘텐츠를 게시할 수 있거나, 상호 작용할 수 있거나, 게시된 콘텐츠를 보기만 할 수 있는 사용자를 결정하거나, 사이트의 사용자를 관리할 수 있는 사용자 및 사이트 자체를 관리할 수 있는 사용자를 결정합니다.

## 사용자 라이선스, 사이트 역할 및 콘텐츠 사용 권한을 함께 사용하는 방법

사용자의 라이선스 유형, 사이트 역할 및 콘텐츠 사용 권한의 교집합은 사용자가 Tableau 사이트에서 가질 수 있는 액세스 수준을 결정합니다.

1. 라이선스 유형은 사용자와 연관됩니다. 사용자에게 할당하려는 사이트 역할에 따라 사용자에게 필요한 라이선스 유형이 결정됩니다.
    
    사용자가 여러 Tableau Cloud 사이트의 멤버인 경우 속하는 모든 사이트에 대한 라이선스가 있어야 합니다.
2. 사이트 역할은 사용자 수준에서도 설정됩니다. 사용자가 여러 Tableau Cloud 사이트의 멤버인 경우 독립 사이트 역할이 할당됩니다. 예를 들어 동일한 사용자가 한 사이트에서는 사이트 관리자 Creator 사이트 역할이고, 다른 사이트에서는 Viewer(뷰어) 사이트 역할일 수 있습니다.
    
    사이트 역할은 사용자가 가질 수 있는 최대한의 기능을 정의합니다.
3. 사용자가 사이트 역할의 최대 기능을 사용할 수 있는지 여부는 콘텐츠 리소스(프로젝트, 데이터 원본, 통합 문서)에 설정된 사용 권한에 따라 다릅니다.

예를 들어 사용자에게 다음과 같은 사이트 액세스 권한이 있다고 가정합니다.

- Creator 라이선스
- Explorer 사이트 역할
- 프로젝트에 대한 저장 사용 권한 기능

이 시나리오에서는 라이선스를 통해 웹 편집 환경 또는 Tableau Desktop의 새 데이터 원본에 연결하고 새 데이터 원본을 만들 수 있으며 사용 권한 규칙에 따라 프로젝트에 저장할 수 있습니다. 그러나 사이트 역할에 의해 저장 기능이 차단되므로 유효 권한에 저장 기능은 포함되지 않습니다. 따라서 이 사용자는 사이트에 콘텐츠를 게시할 수 없습니다.

사용자에게 Creator 라이선스 및 Creator 사이트 역할이 있는 경우에도 적어도 한 프로젝트에 대한 저장 기능이 없는 경우 사이트에 아무것도 게시할 수 없습니다.

자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

## 사용자의 사이트 역할 변경

1. 사이트에 사이트 관리자로 로그인하고 사용자 영역으로 이동합니다.
2. 사용자를 선택하고 동작 > 사이트 역할을 선택합니다.
    
    ![드롭다운 메뉴가 열린 사이트 사용자 테이블에는 사용자를 제거하는 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/users_siterole_change.png)
3. 새 사이트 역할을 선택하고 사이트 역할 변경을 클릭합니다.
    
    ![새 사이트 역할을 선택합니다.](/tableau/current/ko-kr/online/ko-kr/Img/users_siterole_change_select_new.png)
    
    정보 아이콘을 마우스오버하면 각 사이트 역할에 허용된 일반적인 기능의 최대 수준을 표시하는 행렬이 표시됩니다. 자세한 내용은 [각 사이트 역할에 허용되는 일반적인 기능](#site-role-capabilities-summary)을 참조하십시오.

## 각 사이트 역할에 허용되는 일반적인 기능

**참고:** 이 정보는 _사이트_ 역할에 관한 보다 일반적인 정보입니다. _라이선스_ 역할에 따라 사용 가능한 일반적인 작업 목록은 Tableau 가격 페이지에서 [팀 및 조직용](https://www.tableau.com/ko-kr/pricing/teams-orgs "구독 기반 라이선스에 대한 Tableau 가격 페이지를 새 브라우저 창에서 열기") 탭의 표를 참조하십시오.

### Tableau 사이트 역할

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">사이트 역할 이름</th><th style="background-color:#ccc;">사이트 역할이 허용하는 최대 기능</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>라이선스를 사용하지 않는 테넌트 역할</strong></p></td></tr><tr><td colspan="2">- 이 역할을 가진 사용자는 Tableau Cloud Manager에 액세스할 수 있습니다.</td></tr><tr><td>Cloud 관리자</td><td><p>Tableau Cloud Manager에서만 사용할 수 있으며 Tableau Cloud 사이트에서는 할당할 수 없습니다.</p><p>이 역할은 Tableau Cloud 내에서 가장 높은 관리 수준으로, 테넌트 수준에서 조직 전체에 사이트를 만들고, 사용자를 관리하고, 라이선스를 할당할 수 있습니다.</p><p>Cloud 관리자는 라이선스를 소비하지 않으며 Tableau Cloud Manager에만 액세스할 수 있습니다. 사이트 액세스 권한을 얻기 위해 Cloud 관리자는 Tableau Cloud Manager를 통해 자신에게 사이트 역할을 할당하여 테넌트 내의 모든 사이트에 액세스할 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm" class="xref">Tableau Cloud Manager 사용</a>을 참조하십시오.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong><span class="mc-variable Variables.sku-creator variable">Creator</span> 라이선스를 사용하는 사이트 역할</strong></p></th></tr><tr><td colspan="2"><p>- 이러한 사이트 역할이 있는 사용자는 Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge 및 Tableau&nbsp;Mobile 같은 Tableau 클라이언트에 액세스할 수 있습니다.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">사이트 관리자 Creator</span></p></td><td><p>이것이 Tableau Cloud 사이트의 가장 높은 액세스 수준입니다.</p><p>위에서 설명한 것처럼 사이트 수준에서만 콘텐츠에 무제한 액세스합니다. 브라우저, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 또는 Tableau&nbsp;Prep에서 Tableau 또는 외부 데이터에 연결하고, 새 데이터 원본을 만들고, 콘텐츠를 작성 및 게시합니다.</p><p>Tableau Server에서 서버 관리자는 사이트 관리자가 사용자를 관리할 수 있는지 여부와 사이트 역할 및 사이트 멤버십을 할당할 수 있는지 여부를 결정할 수 있습니다. Tableau Server에서는 기본적으로, Tableau Cloud에서는 항상 사이트 관리자가 이러한 기능을 사용할 수 있습니다.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>이것은 이전의 게시자 사이트 역할과 유사하지만 새로운 기능을 허용합니다. 이 사이트 역할은 비관리자 사용자에게 최대 수준의 <em>콘텐츠</em> 액세스를 제공합니다.</p><p>브라우저에서 Tableau 또는 외부 데이터에 연결하고, 흐름, 데이터 원본 및 통합 문서를 작성 및 게시하고, 대시보드 스타터에 액세스하고, 게시된 뷰에서 상호 작용 기능을 사용할 수 있습니다. 또한 Tableau Prep이나 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 데이터에 연결하고 흐름, 통합 문서 및 데이터 원본을 게시(업로드/저장)하고 다운로드할 수 있습니다.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 라이선스를 사용하는 사이트 역할</p></th></tr><tr><td colspan="2"><p>- 이러한 사이트 역할이 있는 사용자는 브라우저 또는 Tableau Mobile에서 서버에 액세스할 수 있습니다.</p></td></tr><tr><td><p>사이트 관리자 Explorer</p></td><td><p>사이트 관리자 Creator와 동일한 사이트 및 사용자 구성에 액세스할 수 있지만 웹 편집 환경에서 외부 데이터 또는 가상 연결에는 연결할 수 없습니다.</p><p>Tableau에서 게시한 데이터 원본에 연결하여 새 통합 문서를 만들고 기존 통합 문서를 편집 및 저장할 수 있습니다. 기존 흐름을 편집 및 저장할 수 없습니다. Tableau Prep 흐름을 게시할 수 없습니다.</p></td></tr><tr><td><p>Explorer(게시 가능)</p></td><td><p>기존 데이터 원본을 사용하여 웹에서 통합 문서를 게시하고, 게시된 뷰를 찾아보고 상호 작용하고, 모든 상호 작용 기능을 사용할 수 있습니다.</p><p>웹 편집 환경에서 기존 통합 문서를 편집 및 저장할 수 있습니다. <span class="uicontrol">흐름 실행</span> 권한이 부여된 경우 Tableau Prep 흐름을 실행할 수 있습니다. 통합 문서에 내장된 데이터 연결에서 새로운 독립 실행형 데이터 원본을 저장할 수 없으며 외부 데이터 또는 가상 연결에 연결하거나 새 데이터 원본을 만들 수 없습니다. 기존 흐름을 편집 및 저장할 수 없습니다. Tableau Prep 흐름을 게시할 수 없습니다.</p></td></tr><tr><td><p>Explorer</p></td><td><p>게시된 뷰를 찾아보고 상호 작용할 수 있습니다. 콘텐츠를 구독하고, 데이터 기반 알림을 만들고, Tableau 게시된 데이터 원본에 연결하고, 웹 작성 환경에서 임시 쿼리를 위해 통합 문서를 열 수 있지만 작업을 저장할 수는 없습니다. 가상 연결에 연결할 수 없습니다. 기존 흐름을 편집 및 저장할 수 없습니다. Tableau Prep 흐름을 게시 또는 실행할 수 없습니다.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Viewer(뷰어) 라이선스를 사용하는 사이트 역할</p></th></tr><tr><td><p>Viewer(뷰어)</p></td><td><p>다른 사용자가 만든 게시된 뷰를 볼 수 있고 대부분의 상호 작용 기능을 사용할 수 있습니다. 뷰를 구독하고 이미지로 다운로드 또는 요약 데이터로 다운로드할 수 있습니다. 데이터에 연결할 수 없으며 콘텐츠를 작성, 편집 또는 게시하거나 데이터 알림을 설정할 수 없습니다.</p><p>구체적인 기능 목록에 대해서는 <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/ko-kr/pricing/teams-orgs" target="_blank" title="새 브라우저 탭에서 Tableau 라이선스 가격 페이지를 여는 링크">Tableau 가격 페이지</a>의 행렬에서 <strong>Viewer(뷰어)</strong> 열을 참조하십시오.</p><p><strong>참고:</strong>&nbsp;이전 버전에도 Viewer(뷰어) 사이트 역할이 있었지만 새 Viewer(뷰어) 사이트 역할에는 추가 기능이 있습니다.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>다른 사이트 역할</p></th></tr><tr><td><p>라이선스 없음</p></td><td><p>라이선스가 없는 사용자는 Tableau Server 또는 Tableau Cloud에 로그인할 수 없습니다. 다음과 같은 경우 사용자에게 라이선스 없음 역할이 할당됩니다.</p><ul><li><p>CSV 파일에서 가져온 사용자의 라이선스 수준이 라이선스 없음으로 설정된 경우</p></li><li><p>사용자를 추가하거나 가져올 때 사용 가능한 라이선스 수에 도달한 경우</p></li><li><p>사이트에서 콘텐츠를 소유하는 사용자를 제거한 경우. 사용자는 콘텐츠를 계속 소유하지만 아무 작업도 수행할 수 없게 됩니다.</p></li></ul><p></p></td></tr></tbody></table>

## 콘텐츠를 게시할 수 있는 사용자

다음 사이트 역할은 지정된 수준의 게시 액세스를 허용합니다.

- 사이트 관리자 Creator와 Creator는 전체 연결 및 게시 액세스를 허용합니다.
    
    여기에는 Tableau Desktop 및 웹 편집 환경에서 데이터에 연결하고 새 흐름, 새 통합 문서 및 새 데이터 원본을 게시하는 기능이 포함됩니다. 또한 사이트 역할을 통해 게시된 기존 통합 문서를 편집 및 저장하거나 기존 데이터 원본에 업데이트를 게시할 수 있습니다.
- Explorer(게시 가능) 및 사이트 관리자 Explorer는 [각 사이트 역할에 허용되는 일반적인 기능](#site-role-capabilities-summary)에 설명된 대로 제한적인 게시 기능을 갖습니다.
- Explorer, Viewer(뷰어), 읽기 전용 및 라이선스 없음은 게시를 허용하지 않습니다.