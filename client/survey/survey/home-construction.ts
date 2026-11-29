import definition from "../surveys/residential-construction-market/v1.json";
import { CATALOG } from "../catalog";
import { run, type Definition } from "../engine";

void run(definition as Definition, CATALOG["residential-construction-market"]);
