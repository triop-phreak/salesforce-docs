---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da655885f17571d5eaa4397a5504b1678fcd176ceae371c58d2ddbd4b19876b5
title: Advanced Management 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82cbb5fdabd809dabd676d330b4d60f2d26c6e10666570b0a11678afbafcccd0
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server의 Tableau Advanced Management 정보

**중요:** 2024년 9월 16일부터 Advanced Management는 더 이상 독립 Add-On 옵션으로 사용할 수 없습니다. Advanced Management 기능은 이전에 Advanced Management를 구매한 경우에만 사용할 수 있으며, Tableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle(Tableau Cloud에 사용 가능) 또는 Tableau Enterprise 또는 Tableau Server+(Tableau Server에 사용 가능)와 같은 특정 라이선스 버전을 구매한 경우에만 사용할 수 있습니다.

Tableau Advanced Management는 Tableau Server 기능 모음으로, 보안, 관리 용이성 및 확장성을 개선합니다. Tableau Enterprise가 있으면 Advanced Management 기능을 사용할 수 있습니다.

참고: Tableau Advanced Management에는 다양한 Tableau Server 기능과 개별적으로 설치되는 두 도구 Tableau Content Migration Tool 및 Tableau Resource Monitoring Tool가 포함되어 있습니다. 자세한 내용은 이 항목 뒷부분의 [기능 테이블](#feature_table)을 참조하십시오.

## Advanced Management 라이선스 요구 사항

Advanced Management은 Tableau Server별 배포를 기준으로 라이선스가 부여되며, 배포는 사용자 기반이거나 코어 기반일 수 있습니다. 배포에는 라이선스가 부여된 프로덕션 Tableau Server 설치와 프로덕션 설치를 지원하는 비 프로덕션의 라이선스가 부여된 Tableau Server 설치 2개가 포함됩니다. 배포에 대한 자세한 내용은 [EULA 문서 자료(영문)](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172)를 참조하십시오.

- Advanced Management는 라이선스가 허가된 Tableau Server 배포에서만 활성화할 수 있습니다. 즉, Advanced Management 제품 키를 적용하기 전에 사용자 기반 또는 코어 기반인 유효한 키로 Tableau Server를 먼저 활성화해야 합니다. Advanced Management 기능을 구입하고 제품 키를 얻는 방법에 대한 자세한 내용은 계정 관리자에게 문의하십시오.
- 제품 키가 활성화되고 사용하도록 설정된 경우 Advanced Management에 포함된 모든 기능을 사용할 수 있습니다.
- Advanced Management 제품 키가 제거 또는 비활성화된 경우 유효한 Advanced Management 라이선스가 필요한 기능을 더 이상 사용할 수 없게 됩니다. 관련된 데이터는 삭제되지 않습니다. 각 기능은 라이선스 만료 시 발생하는 상황에 약간의 차이가 있을 수 있습니다. 개별 기능에 대한 자세한 내용은 아래 표의 링크를 참조하십시오.

다음 표에는 포함된 기능 중 유효한 Advanced Management 라이선스가 필요한 기능이 나와 있습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>기능</th><th>설명</th><th>기능을 사용하기 위한 요구 사항</th><th>버전</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-intro.htm" class="xref">Tableau Resource Monitoring Tool 정보</a></td><td><span class="mc-variable Variables.ProductName variable">Tableau Server</span> 상태를 종합적으로 보여 줍니다. <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>를 사용하면 느린 로드 시간, 추출 실패 및 기타 중요 문제의 원인이 되는 문제를 식별하고 최종 사용자 환경에 영향을 미치는 문제를 사전 예방적으로 해결할 수 있습니다.</td><td>모니터링 중인 <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 설치에 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td><p>2019.3 이상에서 사용할 수 있습니다.</p><p>Linux 지원은 버전 2020.4에서 도입되었습니다.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/cmt-intro.htm" class="xref">Tableau Content Migration Tool 정보</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>는 Tableau Server 프로젝트, 사이트 및 배포 간에 콘텐츠를 복사하거나 마이그레이션할 수 있는 손쉬운 방법을 제공합니다. 개별 Tableau Server 설치의 프로젝트 간(예: Tableau Server 개발 인스턴스와 Tableau Server 프로덕션 인스턴스 간)에 또는 단일 Tableau Server 설치의 프로젝트 간에 이 작업을 수행할 수 있습니다.</td><td><ul><li>원본 Tableau Server(이동하려는 콘텐츠가 있는 서버)와 대상 Tableau Server(콘텐츠를 이동하려는 대상 서버) 모두 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</li><li>.NET 4.6.1을 지원하는 Microsoft Windows 버전(Windows 7 이상, Windows Server 2008R2 이상)에 Content Migration Tool 를 설치해야 합니다.</li></ul></td><td>버전 2019.3 이상에서 사용할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/activity_log_overview.htm" class="xref">작업 로그</a></td><td>작업 로그는 향후 분석 및 감사를 위해 로컬 하드 드라이브의 vizportal logs 폴더에 로그 이벤트를 기록합니다.</td><td><p>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</p></td><td>버전 2022.3 이상에서 사용할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/server_external_repo.htm" class="xref">Tableau Server 외부 리포지토리</a></td><td>Tableau Server 외부의 Tableau Server 리포지토리를 배포할 수 있습니다. Tableau Server 리포지토리는 모든 사용자 상호 작용, 추출 새로 고침 및 기타 항목에 대한 데이터를 저장하는 PostgreSQL 데이터베이스입니다.</td><td>외부 리포지토리를 사용 중인 Tableau Server에 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td><p>버전 2019.3 이상에서 사용할 수 있습니다.</p><p>- AWS는 Tableau Server 버전 2019.3 이상에서 지원됩니다.</p><p>- Azure는 Tableau Server 버전 2020.4 이상에서 지원됩니다.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/server_node_roles.htm" class="xref">노드 역할을 통한 워크로드 관리</a></td><td>노드 역할을 사용하면 Tableau Server 설치에서 특정 유형의 워크로드가 처리되는 위치를 구성할 수 있습니다. 노드 역할 기능을 사용하면 리소스를 특정 워크로드(예: 추출 새로 고침, 구독) 전용으로 할당하거나 확장할 수 있습니다.</td><td>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td>버전 2019.3 이상에서 사용할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/security_kms.htm" class="xref">Tableau Server 키 관리 시스템</a></td><td>추출 암호화를 위한 KMS로 AWS를 사용하도록 Tableau Server를 구성하는 추가 기능을 제공합니다.</td><td>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td><p>버전 2019.3 이상에서 사용할 수 있습니다.</p><p>- AWS는 Tableau Server 버전 2019.3 이상에서 지원됩니다.</p><p>- Azure는 Tableau Server 버전 2021.1 이상에서 지원됩니다.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage.htm" class="xref">Tableau Server 외부 파일 저장소</a></td><td>NAS(네트워크 연결 저장소)를 파일 저장소로 사용할 수 있습니다. 이 경우 파일 저장소를 Tableau Server 로컬에서 실행할 필요가 없습니다.</td><td>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td>버전 2020.1 이상에서 사용할 수 있습니다.</td></tr><tr><td>Tableau 백그라운더 리소스 제한</td><td>Tableau Server Resource Limits Manager는 설정된 리소스 제한과 관련하여 백그라운더 리소스 사용량을 추적함으로써 리소스 제한이 올바르게 적용되는지 확인합니다.</td><td>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td>버전 2022.1 이상에서 사용할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/server_tsig_overview.htm" class="xref">Tableau Server 독립 게이트웨이</a></td><td>Tableau Server 독립 게이트웨이를 사용하면 Tableau Server 관리형 역방향 프록시를 별도의 컴퓨터에 설치할 수 있습니다. DMZ에 독립 게이트웨이를 설치하여 Server 설치 및 모든 데이터에 대한 보안을 제공할 수 있습니다. 독립 게이트웨이는 다양한 구성으로 사용할 수 있으며 클라이언트 연결 요구 사항에 맞게 확장할 수 있습니다.</td><td>Tableau Server에 유효한 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스가 있어야 합니다.</td><td>버전 2022.1 이상에서 사용할 수 있습니다.</td></tr></tbody></table>

## Advanced Management 제품 키 활성화

Advanced Management 라이선스는 Tableau Server 설치에 적용되며 사용자 기반 및 코어 기반 설치 모두에 사용할 수 있습니다.

다음은 Tableau Server 설치에서 Advanced Management를 활성화하는 방법에 대한 간략한 개요입니다.

TSM 웹 인터페이스 사용

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850
2. **구성** 탭에서 **라이선스**를 클릭합니다. **라이선스 활성화**를 클릭합니다.
3. Advanced Management 제품 키를 입력하거나 붙여 넣고 **활성화**를 클릭합니다.
4. **등록** 페이지에서 등록 정보를 입력하고 **등록**을 클릭합니다.
5. 등록이 완료된 후 메시지에 따라 Tableau Server를 다시 시작합니다.
    
    **참고:** 새 Tableau Server 설치인 경우 Tableau Server 제품 키를 적용하기 전에 Advanced Management 키를 적용하면 오류가 표시됩니다. 그러나 설치를 계속하고 위에 설명된 것과 동일한 단계를 사용하여 Tableau Server 제품 키를 적용할 수 있습니다.

TSM CLI 사용

1. Tableau Server 클러스터의 노드에서 관리자로 명령 프롬프트를 엽니다.
2. Advanced Management 제품 키를 사용하여 다음 명령을 실행하여 라이선스를 활성화합니다.
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **참고:** 새 Tableau Server 설치인 경우 이 명령을 두 번 실행해야 합니다. 먼저 Tableau Server 제품 키를 사용하여 실행한 다음 Advanced Management 제품 키를 사용하여 실행합니다.
3. 변경 사항을 적용하고 서버를 다시 시작합니다.
    
    `tsm pending-changes apply`

### 이 작업을 수행할 수 있는 사용자

서버 관리자만 Advanced Management 라이선스 키를 활성화할 수 있습니다.

## 이 섹션의 다른 문서