import {Button} from "@mantine/core";
import {IconSpeakerphone} from "@tabler/icons-react";
import {t} from "@lingui/macro";
import {Event} from "../../../types.ts";
import {ekklesiaKitUrl} from "../../../utilites/ekklesiaKit.ts";

interface OpenEkklesiaKitButtonProps {
    event: Event;
    siteUrl: string;
}

export const OpenEkklesiaKitButton = ({event, siteUrl}: OpenEkklesiaKitButtonProps) => (
    <Button
        component="a"
        href={ekklesiaKitUrl(siteUrl, event)}
        target="_blank"
        rel="noopener noreferrer"
        variant="transparent"
        leftSection={<IconSpeakerphone size={16}/>}
        data-testid="ekklesia-kit-open-button"
    >
        {t`Open Promo Kit`}
    </Button>
);
