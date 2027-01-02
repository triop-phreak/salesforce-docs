---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1b296cc7564a9213a720ab930b4e048718bf1305a563f01856b60ce8c28c85c
title: 사이트란
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50db24cb105987d1d1db902331d63d35ff574ef63a46c2e03d12c0529d131549
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트란

_사이트_라는 용어를 "연결된 컴퓨터의 모음"이라는 의미로 사용하거나 "웹 사이트"를 줄여서 말하는 용도로 사용하겠지만, Tableau에서 사이트는 동일한 Tableau Server 인스턴스의 다른 모든 그룹 및 콘텐츠와 분리된 사용자, 그룹 및 콘텐츠(통합 문서, 데이터 원본)의 모음을 의미합니다. 다른 방식으로 말하면, Tableau Server는 다중 테넌트를 지원하므로 서버 관리자가 서버에서 여러 사용자 및 콘텐츠 집합에 사용할 사이트를 만들 수 있습니다.

모든 서버 콘텐츠의 게시, 액세스 및 관리는 사이트별로 수행됩니다. 각 사이트에는 고유한 URL과 자체적인 사용자 집합이 있습니다. 각 서버의 사용자는 여러 사이트에 추가될 수 있지만, 각 사이트의 콘텐츠(프로젝트, 통합 문서 및 데이터 원본)는 다른 사이트의 콘텐츠와 완전히 분리됩니다.

Tableau Server 배포의 서버 관리자인 경우 **서버 관리** 섹션의 [사이트 개요](https://help.tableau.com/current/server/ko-kr/sites_intro.htm "새 브라우저 탭에서 항목이 열림")에서 사이트 개념, 사이트를 사용하는 시기(프로젝트와 비교) 등에 대해 자세히 배울 수 있습니다.

**참고:** 이 문서에서는 Tableau Server 배포 시 사이트 구성에 대해 설명합니다. Tableau Cloud의 경우 [사이트 관리자 역할 및 작업](https://help.tableau.com/current/online/ko-kr/to_site_startup.htm "새 브라우저 탭에서 Tableau Cloud 도움말을 엽니다.")을 참조하십시오.

## 사이트 관리자 작업

서버 관리자 사이트 역할은 사용자에게 전체 Tableau Server 배포에 대한 무제한 액세스 권한을 제공하지만, 사이트 관리자 사이트 역할은 사용자에게 사이트 수준의 무제한 또는 최소한으로 제한된 액세스 권한을 제공합니다. 사이트 관리자 Creator와 사이트 관리자 Explorer 간의 차이점은 데이터 연결 및 게시 액세스 수준에 있습니다. 두 사이트 역할 모두 사이트 자체를 관리하고 사이트 사용자를 관리할 수 있습니다. 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.

서버 관리자는 서버 및 사이트 수준 모두에서 작업할 수 있지만 두 작업 수준을 구분해야 합니다. 사이트 관리자는 대개 조직의 Tableau 사용자가 데이터 원본 및 통합 문서에 대해 게시, 공유, 관리 및 연결 작업을 수행할 수 있도록 프레임워크를 만들고 유지 관리하는 일을 담당합니다. 즉, 사이트 관리자 작업에는 다음이 포함됩니다(두 사이트 역할 모두 이 액세스 수준을 허용함).

- 사이트의 데이터 원본 및 통합 문서를 구성하는 프로젝트 계층 만들기
    
    여기에는 프로젝트 리더에게 프로젝트 수준 관리를 위임하는 작업이 포함될 수 있습니다.
- 그룹 만들기 및 사용자가 필요한 콘텐츠만 액세스할 수 있게 하는 사용 권한 할당
- 사용자 추가 및 제거, 사용자의 사이트 역할 할당
    
    이 작업은 사이트에서 기본적으로 허용되지만 서버 관리자가 이 액세스 권한을 서버 수준으로 제한할 수 있습니다.
- 사이트의 추출 및 구독 일정 관리
- 사이트 작업 모니터링

서버 관리자와 사이트 관리자 간의 구분에 대한 자세한 내용은 **서버 관리** 섹션에서 [관리자 수준 사이트 액세스 권한](https://help.tableau.com/current/server-linux/ko-kr/sites_intro.htm#admin-access-sites)을 참조하십시오.

## 사이트 설정 단계

아래 표에서는 사이트 설정의 대략적인 단계와 자세한 정보를 얻을 수 있는 항목 링크를 보여 줍니다. 하지만 단계는 환경에 맞게 원하는 순서로 완료해도 됩니다.

사이트를 구성하는 단계를 수행하기 전에 시간을 내어 이 섹션의 문서를 통해 사이트 인증, 사이트 역할, 프로젝트 및 사용 권한에 대해 숙지하는 것이 좋습니다. 가장 좋은 것은 프로젝트, 그룹 및 전체 사용 권한 전략에 대한 계획을 수립하고 문서화하는 것입니다. 그런 다음 소수의 프로젝트를 설정하고 예비 사용자 집합을 추가하여 계획을 테스트하고 문제를 해결한 후 나머지 사용자를 추가합니다. 관리자는 사용자들이 사이트에 대한 작업을 시작한 후에도 여러 사이트 설정을 변경할 수 있지만 프로덕션 환경에 구현하고 나서는 변경 내용이 최소화될 수 있도록 노력하는 것이 좋습니다.

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 33%;"><col style="width: 67%;"></colgroup><tbody><tr><td><p><strong>계획</strong></p></td><td><p>이 표 위의 권장 사항을 보완하려면 <a href="https://help.tableau.com/current/server-linux/ko-kr/site_admin_planning.htm" class="xref">사이트 계획 수립</a>에서 사이트 구성 요소가 함께 작동하는 방법을 살펴보십시오.</p></td></tr><tr><td><strong>액세스 구성</strong></td><td><p>서버 관리자와 협력하여 사용자가 사이트에 로그인하는 방법을 결정하고 사이트를 적절히 구성합니다.</p><p>예를 들어 서버가 SAML을 사용하여 SSO(Single Sign-On)로 구성된 경우 사이트 수준에서도 SAML 인증을 구성할 수 있습니다.</p></td></tr><tr><td><strong>프로젝트 만들기 및 사용 권한 구조</strong></td><td><p>프로젝트를 사용하면 콘텐츠 구성, 프로젝트 수준 콘텐츠 관리 위임 및 사용 권한 관리를 효과적으로 수행할 수 있습니다. 시작하려면 <a href="https://help.tableau.com/current/server-linux/ko-kr/projects.htm" class="xref">프로젝트를 사용하여 콘텐츠 액세스 관리</a>를 참조하십시오.</p></td></tr><tr><td><strong>사용자 추가</strong><p>&nbsp;</p></td><td><p>사이트에 로그인할 수 있는 사용자를 결정합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/sites_addusers.htm" class="xref">사이트에 사용자 추가</a>를 참조하십시오.</p></td></tr><tr><td><strong><span class="mc-variable Variables.ProductName variable">Tableau Server</span>으로 데이터 가져오기</strong></td><td><p>프로젝트 및 사용 권한 구조를 만든 후에는 확인된 데이터 원본을 사이트의 적절한 프로젝트에 게시하고 관리할 수 있는 승인된 사용자를 지정합니다.</p><p>일부 조직에서는 사용자가 여러 Tableau 역할을 담당합니다. 사이트 관리자는 일반적으로 데이터 스튜어드입니다. 다시 말해 Tableau 데이터 연결을 만들고, 게시하고, 관리한다는 의미입니다. 사이트 관리자라면 사이트 관리자 Creator 사이트 역할이 지정되어 있는지 확인하십시오.</p><p>콘텐츠가 사이트에 게시되면 연결 정보(자격 증명, 액세스 토큰)를 유지 관리하고 일정을 새로 고칠 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/schedule_add.htm" class="xref">일정에 따른 데이터 새로 고침</a>을 참조하십시오.</p></td></tr><tr><td><strong>사이트 사용량 및 성능 분석</strong><p>&nbsp;</p></td><td><p>사용량, 성능 및 기타 메트릭을 모니터링합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/adminview.htm" class="xref">관리 뷰 </a>를 참조하십시오.</p></td></tr></tbody></table>