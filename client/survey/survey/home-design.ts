import definition from "../surveys/home-design/v1.json";
import { CATALOG } from "../catalog";
import { run, type Definition } from "../engine";

void run(definition as Definition, CATALOG["home-design"]);
