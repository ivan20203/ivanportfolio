import { Column, Heading, Meta, Schema, Text, SmartLink, Row } from "@once-ui-system/core";
import { baseURL, about, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Projects – Ivan Pupo",
    description: "Web projects and applications by Ivan Pupo",
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent("Projects")}`,
    path: "/projects",
  });
}

export default function Projects() {
  const projects = [
    {
      name: "LangGecko",
      url: "https://langgecko.com",
      description: "Full-stack SaaS platform for creating bilingual audio content for language learning.",
    },
    {
      name: "FriendsDashboard",
      url: "https://friendsdashboard.com",
      description: "Social dashboard platform for managing and tracking friendships and social connections.",
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/projects"
        title="Projects – Ivan Pupo"
        description="Web projects and applications by Ivan Pupo"
        image={`/api/og/generate?title=${encodeURIComponent("Projects")}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        Projects
      </Heading>
      <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
        {projects.map((project) => (
          <Column
            key={project.name}
            fillWidth
            gap="m"
            padding="l"
            data-border="rounded"
            data-surface="elevated"
          >
            <Row fillWidth horizontal="between" vertical="center" wrap>
              <Column gap="s" flex={1}>
                <Heading variant="heading-strong-l">{project.name}</Heading>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  {project.description}
                </Text>
              </Column>
              <SmartLink
                href={project.url}
                suffixIcon="arrowUpRightFromSquare"
                style={{ margin: "0", width: "fit-content" }}
              >
                <Text variant="body-default-s">Visit website</Text>
              </SmartLink>
            </Row>
          </Column>
        ))}
      </Column>
    </Column>
  );
}
