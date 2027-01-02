---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 176b47c1318d1e36283dd9bf8a918998aa40001e40823757ff4a05303317c34e
title: Advanced Management 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/ko-kr/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e472e65968c42cc5ff76d1757aeb26a12238ae24f611e87c56ac4621c640f924
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud의 Tableau Advanced Management 정보

**중요:** 2024년 9월 16일부터 Advanced Management는 더 이상 독립 Add-On 옵션으로 사용할 수 없습니다. Advanced Management 기능은 이전에 Advanced Management를 구매한 경우에만 사용할 수 있으며, Tableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle(Tableau Cloud에 사용 가능) 또는 Tableau Enterprise 또는 Tableau Server+(Tableau Server에 사용 가능)와 같은 특정 라이선스 버전을 구매한 경우에만 사용할 수 있습니다.

Tableau Advanced Management는 Tableau Cloud 배포의 보안, 관리 용이성 및 확장성을 개선하도록 설계된 기능 모음입니다.

## Advanced Management 라이선스

Advanced Management은 Tableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle의 일부로 Tableau Cloud별 배포 기준으로 라이선스가 부여됩니다.

- Advanced Management는 Tableau Cloud 배포에만 사용할 수 있습니다. 기존 Tableau Cloud 배포에 대한 Advanced Management 구입 방법에 대한 자세한 내용은 계정 관리자에게 문의하십시오.
- 배포의 Advanced Management가 제거되거나 비활성화되면 Advanced Management에 연결된 기능을 더 이상 사용할 수 없게 됩니다.

## 기능 표

다음 표에는 Advanced Management에 포함된 기능이 나와 있습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>기능</th><th>설명</th><th>기능을 사용하기 위한 요구 사항</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>는 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 배포의 Tableau 프로젝트 간에 콘텐츠를 복사하거나 마이그레이션할 수 있는 손쉬운 방법을 제공합니다.<p>자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/cmt-intro.htm" class="xref">Tableau Content Migration Tool 정보</a>를 참조하십시오.</p></td><td><ul><li>.NET 4.6.1을 지원하는 Microsoft Windows 버전(Windows 7 이상, Windows Server 2008R2 이상)에 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>을 설치해야 합니다.</li></ul></td></tr><tr><td>작업 로그</td><td>작업 로그에는 추가 감사 및 분석을 위해 테넌트 및 사이트 수준 이벤트가 기록됩니다. 검토하려는 이벤트에 따라 TCM(Tableau Cloud Manager) REST API 또는 Amazon S3(Simple Storage Service)를 사용하여 로그 데이터에 액세스합니다. 데이터는 15분 이내에 업데이트되며 최장 365일 동안 보존됩니다.<p>자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm" class="xref">작업 로그</a>를 참조하십시오.</p></td><td><ul><li><p>TCM REST API: Cloud 관리자 역할이 있는 Tableau 사용자와 API 호출을 수행할 수 있는 클라이언트가 필요합니다. 자세한 내용은 <a href="https://help.tableau.com/current/api/cloud-manager/ko-kr/index.html" target="_blank">TCM REST API 개요</a>를 참조하십시오.</p></li><li><p>Amazon S3: AWS(Amazon Web Services) 계정, 데이터 수신을 위한 Amazon S3 버킷 및 AWS 키 관리 서비스의 키가 필요합니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/activity_log_setup.htm" class="xref">작업 로그 설정</a>을 참조하십시오.</p></li></ul></td></tr><tr><td>관리자 인사이트 데이터 보존</td><td>관리자 인사이트 데이터 원본에는 최대 365일 분량의 사이트 데이터가 보존됩니다.<p>자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/adminview_insights.htm" class="xref">관리자 인사이트를 사용하여 사용자 지정 뷰 만들기</a>를 참조하십시오.</p></td><td>&nbsp;</td></tr><tr><td>고객 관리형 암호화 키</td><td>고객 관리형 암호화 키는 고객이 관리하는 사이트별 키로 사이트 데이터 추출을 암호화할 수 있도록 하여 추가 수준의 보안을 제공합니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/to_customer_managed_encryption_keys.htm" class="xref">고객 관리형 암호화 키</a>를 참조하십시오.</td><td>&nbsp;</td></tr><tr><td>사이트 용량 증가</td><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span>를 사용하면 라이선스가 있는 사이트의 용량이 다음과 같이 증가합니다.<ul><li>최대 5TB(테라바이트)의 저장소</li><li>25GB(기가바이트)의 파일 크기 권장</li></ul><p>사이트 용량에 대한 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm" class="xref">Tableau Cloud 용량</a>을 참조하십시오.</p></td><td>&nbsp;</td></tr></tbody></table>

## 이 섹션의 다른 문서