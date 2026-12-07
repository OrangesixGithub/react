import stylistic from "@stylistic/eslint-plugin";

const listStyle = stylistic.rules["list-style"];

/**
 * Regra local de espaçamento dentro das chaves.
 *
 * O @stylistic v6 removeu a regra object-curly-spacing e incorporou o comportamento à list-style,
 * que também valida quebras de linha e vírgulas. Esta regra reaproveita a list-style e repassa
 * apenas os relatórios de espaçamento, preservando o comportamento anterior.
 */
const curlySpacing = {
    ...listStyle,
    create(context) {
        // Intercepta os relatórios da list-style e descarta os que não tratam de espaçamento.
        const spacingContext = Object.create(context, {
            report: {
                value(report) {
                    if (report.messageId === "shouldSpacing" || report.messageId === "shouldNotSpacing") {
                        context.report(report);
                    }
                },
            },
        });
        return listStyle.create(spacingContext);
    },
};

export default {
    rules: {
        "curly-spacing": curlySpacing,
    },
};
