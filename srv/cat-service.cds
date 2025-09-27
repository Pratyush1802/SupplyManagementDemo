using my.bankinfo as my from '../db/schema';
service CatalogService {
    entity Banks as projection on my.Banks;
    entity GeneralInformation as projection on my.GeneralInformation;
    entity TaxIdentification as projection on my.TaxIdentification;
    entity ChangeHistory as projection on my.ChangeHistory;
    entity WithholdingTax as projection on my.WithholdingTax;
}