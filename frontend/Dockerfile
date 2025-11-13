FROM node:22.17.0-alpine
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# Enable corepack and install pnpm
RUN corepack enable
RUN corepack prepare pnpm@latest --activate

RUN apk add --no-cache openssl
RUN apk add --no-cache git
RUN apk add --no-cache rsync

# Create group and modify existing node user to match Kubernetes security context
RUN addgroup -g 3000 appgroup && \
    adduser node appgroup

# Increase file watcher limit
RUN echo fs.inotify.max_user_watches=524288 | tee -a /etc/sysctl.conf

COPY entrypoint.preview.sh /entrypoint.preview.sh
RUN chmod +x /entrypoint.preview.sh

# Switch to non-root user
USER node

WORKDIR /app/project

# Copy package files
COPY package.json .
COPY --chown=node:appgroup pnpm-lock.yaml* ./

# Install dependencies with fallback to npm if pnpm fails
RUN if command -v pnpm >/dev/null 2>&1; then \
        echo "Using pnpm..." && pnpm install; \
    else \
        echo "pnpm not found, using npm..." && rm -f pnpm-lock.yaml && npm install; \
    fi

EXPOSE 3000

ENTRYPOINT ["/entrypoint.preview.sh"]

